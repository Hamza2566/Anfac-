# ANFAC — Vehicle Registration & Tracking Management

Full-stack React + Express + Prisma + PostgreSQL application prepared for Render.

## Features
- Staff login with bcrypt password hashing and HTTP-only JWT cookie
- Role-aware users (`ADMIN`, `STAFF`)
- Dashboard counts and recent registrations
- Vehicle registration, editing, status management, details and deletion
- Immutable automatically generated tracking codes (`ANF-BAJ-000001`)
- Search by tracking code, plate, driver, phone; type/status/date filters and pagination
- English/Somali UI toggle
- QR code registration card and print layout
- CSV export, JSON backup and restore (admin only)
- Optional Cloudinary image upload; local data URLs are supported for development only

## Requirements
Node 20+, PostgreSQL 14+.

## Local setup
1. `cd server && cp .env.example .env`
2. Set `DATABASE_URL`, `JWT_SECRET`, `NATIONAL_ID_ENCRYPTION_KEY` (generate with `openssl rand -hex 32`), and optionally Cloudinary credentials in `server/.env`. Keep the encryption key safe and stable; losing it makes stored national IDs unreadable.
3. From the repository root run `npm install`.
4. `cd server && npx prisma migrate dev --name init && npm run seed`
5. From root: `npm run dev`
6. Open the Vite URL (normally http://localhost:5173).

Seed login: `admin@anfac.local` / `ChangeMe123!`.
Change this password immediately and do not use the seed credentials in production.

## Render deployment
Create a Render PostgreSQL database. Create a **Web Service** from this repository:
- Build command: `npm install && npx prisma generate --schema server/prisma/schema.prisma && npm run build`
- Start command: `npx prisma migrate deploy --schema server/prisma/schema.prisma && npm start -w server`
- Environment: `NODE_ENV=production`, `DATABASE_URL` (Render internal database URL), `JWT_SECRET`, `NATIONAL_ID_ENCRYPTION_KEY`, `CLIENT_ORIGIN` (your deployed URL), and optional Cloudinary variables. The included `render.yaml` creates the database and generates both secrets.
- After the first successful deploy, run `npm run seed -w server` once from the Render Shell to create the initial administrator. Then sign in and change the seed password using the password-change API or your own admin password workflow.

The server serves the built React app in production. The app uses PostgreSQL as its source of truth; browser storage is not used for vehicle records.

## Important production notes
- Tracking codes are allocated transactionally from a PostgreSQL sequence and protected by a unique database constraint. They are not derived from editable vehicle fields.
- National ID numbers are encrypted at application level using AES-256-GCM before database storage. Keep `NATIONAL_ID_ENCRYPTION_KEY` backed up securely; changing or losing it makes existing IDs unreadable. Restrict account access, use HTTPS, limit staff permissions, establish retention rules, and add audit logging before production use. National IDs are never exposed by public tracking or CSV export.
- QR codes point to the public tracking URL. Public tracking intentionally returns only non-sensitive registration details, never national ID numbers.
- For reliable image storage on Render, configure Cloudinary. Render's local filesystem is ephemeral; local data-URL uploads are only suitable for local testing.
- GPS is a registration-time location record only. Live tracking requires a physical GPS device/service integration.
- Configure backups for the Render PostgreSQL database. The in-app JSON backup is an additional admin export, not a substitute for managed database backups.
