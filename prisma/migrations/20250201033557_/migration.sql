/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `station` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[code]` on the table `station` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[ip]` on the table `station` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `item_index` to the `menu` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "menu" ADD COLUMN     "icon" TEXT,
ADD COLUMN     "item_index" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "violation" ALTER COLUMN "is_sync" SET DEFAULT true;

-- CreateIndex
CREATE UNIQUE INDEX "station_name_key" ON "station"("name");

-- CreateIndex
CREATE UNIQUE INDEX "station_code_key" ON "station"("code");

-- CreateIndex
CREATE UNIQUE INDEX "station_ip_key" ON "station"("ip");
