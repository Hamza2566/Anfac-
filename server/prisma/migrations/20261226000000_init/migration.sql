CREATE TYPE "Role" AS ENUM ('ADMIN', 'STAFF');
CREATE TYPE "VehicleType" AS ENUM ('BAJAJ', 'MOTORCYCLE', 'TAXI', 'MINIBUS', 'BUS', 'TRUCK', 'OTHER');
CREATE TYPE "VehicleStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED');

CREATE TABLE "User" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "role" "Role" NOT NULL DEFAULT 'STAFF',
  "active" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

CREATE TABLE "Vehicle" (
  "id" TEXT NOT NULL,
  "trackingCode" TEXT NOT NULL,
  "sequenceNumber" SERIAL NOT NULL,
  "driverFullName" TEXT NOT NULL,
  "nationalIdNumber" TEXT NOT NULL,
  "plateNumber" TEXT NOT NULL,
  "phoneNumber" TEXT NOT NULL,
  "ownerName" TEXT NOT NULL,
  "type" "VehicleType" NOT NULL,
  "vehiclePhotoUrl" TEXT,
  "driverPhotoUrl" TEXT,
  "gpsLatitude" DOUBLE PRECISION,
  "gpsLongitude" DOUBLE PRECISION,
  "gpsLabel" TEXT,
  "registeredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "status" "VehicleStatus" NOT NULL DEFAULT 'ACTIVE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "createdById" TEXT,
  CONSTRAINT "Vehicle_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Vehicle_trackingCode_key" ON "Vehicle"("trackingCode");
CREATE UNIQUE INDEX "Vehicle_sequenceNumber_key" ON "Vehicle"("sequenceNumber");
CREATE UNIQUE INDEX "Vehicle_plateNumber_key" ON "Vehicle"("plateNumber");
CREATE INDEX "Vehicle_driverFullName_idx" ON "Vehicle"("driverFullName");
CREATE INDEX "Vehicle_phoneNumber_idx" ON "Vehicle"("phoneNumber");
CREATE INDEX "Vehicle_type_status_idx" ON "Vehicle"("type", "status");
CREATE INDEX "Vehicle_registeredAt_idx" ON "Vehicle"("registeredAt");
