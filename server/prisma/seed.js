import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();
const email = 'admin@anfac.local';
const passwordHash = await bcrypt.hash('ChangeMe123!', 12);
await prisma.user.upsert({
  where: { email },
  update: {
    passwordHash,
    name: 'ANFAC Administrator',
    role: 'ADMIN'
  },
  create: {
    name: 'ANFAC Administrator',
    email,
    passwordHash,
    role: 'ADMIN'
  }
});
console.log(`Seed admin ready: ${email} / ChangeMe123! (change immediately)`);
await prisma.$disconnect();
