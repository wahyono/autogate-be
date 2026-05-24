/*
  Warnings:

  - You are about to drop the `cctv` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "cctv" DROP CONSTRAINT "cctv_id_station_fkey";

-- AlterTable
ALTER TABLE "station" ADD COLUMN     "ip_cctv" TEXT,
ADD COLUMN     "url_cctv" TEXT;

-- DropTable
DROP TABLE "cctv";
