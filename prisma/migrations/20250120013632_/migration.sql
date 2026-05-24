/*
  Warnings:

  - A unique constraint covering the columns `[menu_index]` on the table `menu` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `menu_index` to the `menu` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "menu" ADD COLUMN     "menu_index" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "station" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "address" TEXT,
    "ip" TEXT NOT NULL,
    "max_speed" INTEGER NOT NULL,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "status" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "station_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cctv" (
    "id" TEXT NOT NULL,
    "id_station" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "url" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cctv_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "menu_menu_index_key" ON "menu"("menu_index");

-- AddForeignKey
ALTER TABLE "cctv" ADD CONSTRAINT "cctv_id_station_fkey" FOREIGN KEY ("id_station") REFERENCES "station"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
