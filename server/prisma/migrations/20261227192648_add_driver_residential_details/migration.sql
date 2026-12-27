-- CreateEnum
CREATE TYPE "HouseOwnership" AS ENUM ('OWNED', 'RENTED');

-- AlterTable
ALTER TABLE "Vehicle" ADD COLUMN     "homeQabale" TEXT,
ADD COLUMN     "houseOwnership" "HouseOwnership";
