import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { v2 as cloudinary } from 'cloudinary';

import { createCipheriv, createDecipheriv, randomBytes, createHash } from 'node:crypto';


const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 4000;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) console.warn('WARNING: Set a JWT_SECRET of at least 32 characters.');
app.set('trust proxy', 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' }, contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '12mb' }));
app.use(morgan('tiny'));
app.use('/api/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false }));

cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
const hasCloudinary = Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
function nationalIdKey() {
  const raw = process.env.NATIONAL_ID_ENCRYPTION_KEY || '';
  if (raw.length < 32) throw new Error('NATIONAL_ID_ENCRYPTION_KEY must contain at least 32 characters.');
  return createHash('sha256').update(raw, 'utf8').digest();
}
function encryptNationalId(value) {
  const iv = randomBytes(12); const cipher = createCipheriv('aes-256-gcm', nationalIdKey(), iv);
  const encrypted = Buffer.concat([cipher.update(String(value), 'utf8'), cipher.final()]);
  return `enc:v1:${iv.toString('hex')}:${cipher.getAuthTag().toString('hex')}:${encrypted.toString('hex')}`;
}
function decryptNationalId(value) {
  if (!value?.startsWith('enc:v1:')) return value;
  const [, , ivHex, tagHex, dataHex] = value.split(':');
  const decipher = createDecipheriv('aes-256-gcm', nationalIdKey(), Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
  return Buffer.concat([decipher.update(Buffer.from(dataHex, 'hex')), decipher.final()]).toString('utf8');
}
const typeCodes = { BAJAJ: 'BAJ', MOTORCYCLE: 'MOT', TAXI: 'TAX', MINIBUS: 'MBU', BUS: 'BUS', TRUCK: 'TRK', OTHER: 'OTH' };
const publicVehicleSelect = { id: true, trackingCode: true, plateNumber: true, driverFullName: true, phoneNumber: true, ownerName: true, type: true, vehiclePhotoUrl: true, driverPhotoUrl: true, gpsLatitude: true, gpsLongitude: true, gpsLabel: true, registeredAt: true, status: true };
function tokenFor(user) { return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '12h' }); }
function auth(req, res, next) {
  const token = req.cookies?.anfac;
  const bearer = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7)
    : null;

  let decoded;

  try {
    decoded = jwt.verify(bearer || token || '', process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({
      error: 'Authentication required.'
    });
  }

  prisma.user.findUnique({
    where: { id: decoded.sub },
    select: { id: true, role: true, active: true }
  })
    .then(user => {
      if (!user || !user.active) {
        return res.status(401).json({
          error: 'Account is disabled or no longer exists.'
        });
      }

      req.user = {
        sub: user.id,
        role: user.role
      };

      next();
    })
    .catch(error => {
      console.error('Authentication error:', error);
      res.status(500).json({
        error: 'Authentication service unavailable.'
      });
    });
}
function admin(req, res, next) {
  if (req.user?.role !== 'ADMIN') {
    return res.status(403).json({ error: 'Administrator access required.' });
  }
  next();
}

function adminOrStaff(req, res, next) {
  if (!['ADMIN', 'STAFF'].includes(req.user?.role)) {
    return res.status(403).json({ error: 'Access denied.' });
  }
  next();
}
function cleanVehicle(body) {
  const required = [
    'driverFullName',
    'nationalIdNumber',
    'plateNumber',
    'phoneNumber',
    'ownerName',
    'type'
  ];

  for (const field of required) {
    if (!String(body[field] ?? '').trim()) {
      throw new Error(`${field} is required.`);
    }
  }

  const allowed = [
    'BAJAJ',
    'MOTORCYCLE',
    'TAXI',
    'MINIBUS',
    'BUS',
    'TRUCK',
    'OTHER'
  ];

  if (!allowed.includes(body.type)) {
    throw new Error('Invalid vehicle type.');
  }

  const ownership = body.houseOwnership || null;

  if (ownership && !['OWNED', 'RENTED'].includes(ownership)) {
    throw new Error('Invalid house ownership.');
  }

  const lat = body.gpsLatitude === '' || body.gpsLatitude == null
    ? null
    : Number(body.gpsLatitude);

  const lng = body.gpsLongitude === '' || body.gpsLongitude == null
    ? null
    : Number(body.gpsLongitude);

  if (
    (lat !== null && (!Number.isFinite(lat) || lat < -90 || lat > 90)) ||
    (lng !== null && (!Number.isFinite(lng) || lng < -180 || lng > 180))
  ) {
    throw new Error('Invalid GPS coordinates.');
  }

  const statuses = ['ACTIVE', 'INACTIVE', 'SUSPENDED'];

  if (body.status && !statuses.includes(body.status)) {
    throw new Error('Invalid vehicle status.');
  }

  return {
    driverFullName: String(body.driverFullName).trim(),
    nationalIdNumber: encryptNationalId(String(body.nationalIdNumber).trim()),
    plateNumber: String(body.plateNumber).trim().toUpperCase(),
    phoneNumber: String(body.phoneNumber).trim(),
    ownerName: String(body.ownerName).trim(),

    homeQabale: body.homeQabale
      ? String(body.homeQabale).trim()
      : null,

    houseOwnership: ownership,

    type: body.type,
    vehiclePhotoUrl: body.vehiclePhotoUrl || null,
    driverPhotoUrl: body.driverPhotoUrl || null,
    gpsLatitude: lat,
    gpsLongitude: lng,
    gpsLabel: body.gpsLabel
      ? String(body.gpsLabel).trim()
      : null,

    ...(body.status ? { status: body.status } : {}),
    ...(body.registeredAt
      ? { registeredAt: new Date(body.registeredAt) }
      : {})
  };
}
async function uploadImage(value) {
  if (!value) return null;
  if (typeof value !== 'string' || !value.startsWith('data:image/')) return value;
  if (!hasCloudinary) return value;
  const result = await cloudinary.uploader.upload(value, { folder: 'anfac/vehicles', resource_type: 'image' });
  return result.secure_url;
}

app.get('/api/health', (_req,res) => res.json({ ok: true, service: 'ANFAC API' }));
app.post('/api/auth/login', async (req,res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.active || !(await bcrypt.compare(String(req.body.password || ''), user.passwordHash))) return res.status(401).json({ error: 'Email or password is incorrect.' });
  res.json({ token: tokenFor(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});
app.get('/api/auth/me', auth, async (req,res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.sub }, select: { id:true,name:true,email:true,role:true,active:true } });
  if (!user?.active) return res.status(401).json({ error: 'Account is disabled.' });
  res.json({ user });
});
app.post('/api/auth/change-password', auth, async (req,res) => {
  const { currentPassword, newPassword } = req.body;
  if (!newPassword || String(newPassword).length < 12) return res.status(400).json({ error: 'New password must contain at least 12 characters.' });
  const user = await prisma.user.findUnique({ where: { id: req.user.sub } });
  if (!user || !(await bcrypt.compare(String(currentPassword || ''), user.passwordHash))) return res.status(400).json({ error: 'Current password is incorrect.' });
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(newPassword, 12) } });
  res.json({ message: 'Password updated.' });
});
// Admin creates a new worker account
app.post('/api/users/workers', auth, admin, async (req, res) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!name || !email || !password) {
      return res.status(400).json({
        error: 'Name, email and password are required.'
      });
    }

    if (password.length < 12) {
      return res.status(400).json({
        error: 'Password must contain at least 12 characters.'
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const worker = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: 'STAFF'
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        active: true,
        createdAt: true
      }
    });

    res.status(201).json({
      message: 'Worker account created successfully.',
      worker
    });

  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({
        error: 'This email is already registered.'
      });
    }

    console.error(error);
    res.status(500).json({
      error: 'Could not create worker account.'
    });
  }
});
// Admin gets all worker accounts
app.get('/api/users/workers', auth, admin, async (req, res) => {
  try {
    const workers = await prisma.user.findMany({
      where: { role: 'STAFF' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        active: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json({ workers });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'Could not retrieve worker accounts.'
    });
  }
});
// Admin activates or deactivates a worker
app.patch('/api/users/workers/:id/status', auth, admin, async (req, res) => {
  try {
    const { active } = req.body;

    if (typeof active !== 'boolean') {
      return res.status(400).json({
        error: 'Active must be true or false.'
      });
    }

    const worker = await prisma.user.update({
      where: {
        id: req.params.id,
        role: 'STAFF'
      },
      data: { active },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        active: true
      }
    });

    res.json({
      message: active ? 'Worker activated.' : 'Worker deactivated.',
      worker
    });
  } catch (error) {
    console.error(error);
    res.status(404).json({
      error: 'Worker account not found.'
    });
  }
});

app.get('/api/dashboard', auth,admin, async (_req,res) => {
  const [total, grouped, recent, active, inactive, suspended] = await Promise.all([
    prisma.vehicle.count(), prisma.vehicle.groupBy({ by: ['type'], _count: { _all: true } }),
    prisma.vehicle.findMany({ take: 8, orderBy: { registeredAt: 'desc' }, select: publicVehicleSelect }),
    prisma.vehicle.count({ where: { status: 'ACTIVE' } }), prisma.vehicle.count({ where: { status: 'INACTIVE' } }), prisma.vehicle.count({ where: { status: 'SUSPENDED' } })
  ]);
  res.json({ total, counts: Object.fromEntries(grouped.map(x => [x.type, x._count._all])), statusCounts: { ACTIVE: active, INACTIVE: inactive, SUSPENDED: suspended }, recent });
});
app.get('/api/vehicles', auth, admin, async (req,res) => {
  const page = Math.max(1, Number(req.query.page) || 1), limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
  const where = {};
  if (req.query.type && req.query.type !== 'ALL') where.type = req.query.type;
  if (req.query.status && req.query.status !== 'ALL') where.status = req.query.status;
  if (req.query.from || req.query.to) where.registeredAt = { ...(req.query.from ? { gte: new Date(`${req.query.from}T00:00:00`) } : {}), ...(req.query.to ? { lte: new Date(`${req.query.to}T23:59:59.999`) } : {}) };
  if (req.query.q) { const q = String(req.query.q); where.OR = [{ trackingCode: { contains:q, mode:'insensitive' } },{ plateNumber:{contains:q,mode:'insensitive'}},{driverFullName:{contains:q,mode:'insensitive'}},{phoneNumber:{contains:q,mode:'insensitive'}}]; }
  const sortable = ['trackingCode','plateNumber','driverFullName','type','registeredAt','status'];
  const sort = sortable.includes(req.query.sort) ? req.query.sort : 'registeredAt';
  const direction = req.query.order === 'asc' ? 'asc' : 'desc';
  const [items,total] = await Promise.all([prisma.vehicle.findMany({ where, skip:(page-1)*limit, take:limit, orderBy:{ [sort]: direction }, select:publicVehicleSelect }),prisma.vehicle.count({where})]);
  res.json({ items, total, page, pages: Math.max(1,Math.ceil(total/limit)) });
});
app.post('/api/vehicles', auth,adminOrStaff, async (req,res) => {
  try {
    const data = cleanVehicle(req.body);

if (req.user.role === 'STAFF') {
  delete data.status;
}
    data.vehiclePhotoUrl = await uploadImage(data.vehiclePhotoUrl); data.driverPhotoUrl = await uploadImage(data.driverPhotoUrl);
    const vehicle = await prisma.$transaction(async tx => {
      const rows = await tx.$queryRaw`SELECT nextval('"Vehicle_sequenceNumber_seq"') AS value`;
      const sequenceNumber = Number(rows[0].value);
      const trackingCode = `ANF-${typeCodes[data.type]}-${String(sequenceNumber).padStart(6,'0')}`;
      return tx.vehicle.create({ data: { ...data, sequenceNumber, trackingCode, createdById:req.user.sub }, select: publicVehicleSelect });
    });
    res.status(201).json({ vehicle, message:'Vehicle Registered Successfully!' });
  } catch(e) { res.status(e.code === 'P2002' ? 409 : 400).json({ error: e.code === 'P2002' ? 'Plate number or tracking code already exists.' : e.message }); }
});
app.get('/api/vehicles/:id', auth,admin, async (req,res) => {
  const vehicle = await prisma.vehicle.findUnique({ where:{id:req.params.id}, select: { ...publicVehicleSelect, nationalIdNumber:true, sequenceNumber:true, createdAt:true, updatedAt:true } });
  if (!vehicle) return res.status(404).json({error:'Vehicle not found.'});
  if (vehicle) vehicle.nationalIdNumber = decryptNationalId(vehicle.nationalIdNumber);
  res.json({vehicle});
});
app.put('/api/vehicles/:id', auth, admin ,async (req,res) => {
  try {
    const data = cleanVehicle(req.body); data.vehiclePhotoUrl = await uploadImage(data.vehiclePhotoUrl); data.driverPhotoUrl = await uploadImage(data.driverPhotoUrl);
    const vehicle = await prisma.vehicle.update({ where:{id:req.params.id}, data, select:{...publicVehicleSelect,nationalIdNumber:true} });
    vehicle.nationalIdNumber = decryptNationalId(vehicle.nationalIdNumber);
    res.json({vehicle});
  } catch(e) { res.status(e.code === 'P2025' ? 404 : e.code === 'P2002' ? 409 : 400).json({error:e.code === 'P2025' ? 'Vehicle not found.' : e.code === 'P2002' ? 'Plate number is already registered.' : e.message}); }
});
app.patch('/api/vehicles/:id/status', auth,admin, async (req,res) => {
  if (!['ACTIVE','INACTIVE','SUSPENDED'].includes(req.body.status)) return res.status(400).json({error:'Invalid status.'});
  try { const vehicle = await prisma.vehicle.update({where:{id:req.params.id},data:{status:req.body.status},select:publicVehicleSelect}); res.json({vehicle}); } catch { res.status(404).json({error:'Vehicle not found.'}); }
});
app.delete('/api/vehicles/:id', auth, admin, async (req,res) => {
  try { await prisma.vehicle.delete({where:{id:req.params.id}}); res.json({message:'Vehicle deleted.'}); } catch { res.status(404).json({error:'Vehicle not found.'}); }
});
// Public tracking endpoint deliberately excludes national ID and other private account data.
app.get('/api/public/track/:code', async (req,res) => {
  const vehicle = await prisma.vehicle.findUnique({where:{trackingCode:req.params.code.toUpperCase()},select:publicVehicleSelect});
  if (!vehicle) return res.status(404).json({error:'Vehicle Not Found'});
  res.json({vehicle});
});
app.get('/api/export/backup', auth, admin, async (_req,res) => {
  const vehicles = await prisma.vehicle.findMany({orderBy:{sequenceNumber:'asc'}});
  res.setHeader('Content-Disposition',`attachment; filename="anfac-backup-${new Date().toISOString().slice(0,10)}.json"`); res.json({format:'ANFAC_BACKUP_V1',exportedAt:new Date().toISOString(),vehicles});
});
app.post('/api/export/restore', auth, admin, async (req,res) => {
  const rows = req.body?.vehicles;
  if (!Array.isArray(rows) || rows.length > 10000) return res.status(400).json({error:'Invalid backup file.'});
  let restored = 0, skipped = 0;
  for (const row of rows) {
    try {
      const { id, createdAt, updatedAt, ...data } = row;
      await prisma.vehicle.create({data:{...data, registeredAt:new Date(data.registeredAt), createdAt:createdAt?new Date(createdAt):undefined, updatedAt:undefined}}); restored++;
    } catch { skipped++; }
  }
  await prisma.$executeRaw`SELECT setval(pg_get_serial_sequence('"Vehicle"', 'sequenceNumber'), COALESCE((SELECT MAX("sequenceNumber") FROM "Vehicle"), 1), (SELECT COUNT(*) > 0 FROM "Vehicle"))`;
  res.json({restored,skipped,message:'Restore completed. Existing tracking codes and plate numbers were not overwritten.'});
});
app.get('/api/export/csv', auth, admin, async (_req,res) => {
  const rows = await prisma.vehicle.findMany({orderBy:{registeredAt:'desc'},select:{trackingCode:true,plateNumber:true,driverFullName:true,phoneNumber:true,ownerName:true,type:true,registeredAt:true,status:true,gpsLatitude:true,gpsLongitude:true}});
  const columns = Object.keys(rows[0] || {trackingCode:'',plateNumber:'',driverFullName:'',phoneNumber:'',ownerName:'',type:'',registeredAt:'',status:'',gpsLatitude:'',gpsLongitude:''});
  const quote = v => `"${String(v ?? '').replaceAll('"','""')}"`;
  const csv = '\uFEFF' + [columns.join(','), ...rows.map(r=>columns.map(c=>quote(r[c] instanceof Date?r[c].toISOString():r[c])).join(','))].join('\r\n');
  res.setHeader('Content-Type','text/csv; charset=utf-8'); res.setHeader('Content-Disposition','attachment; filename="anfac-vehicles.csv"'); res.send(csv);
});


app.use((err,_req,res,_next)=>{ console.error(err); res.status(500).json({error:'Unexpected server error.'}); });
// Run a traditional server locally.
// Vercel imports the Express app as a serverless function.
if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`ANFAC API listening on ${PORT}`);
  });
}

export default app;
