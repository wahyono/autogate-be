-- DropIndex
DROP INDEX "station_ip_key";

-- AlterTable
ALTER TABLE "station" ALTER COLUMN "ip" DROP NOT NULL;
