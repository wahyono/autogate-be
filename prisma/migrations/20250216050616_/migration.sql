/*
  Warnings:

  - A unique constraint covering the columns `[station_code]` on the table `station` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `station_code` to the `station` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "station" ADD COLUMN     "station_code" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "station_station_code_key" ON "station"("station_code");
