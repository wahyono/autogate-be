/*
  Warnings:

  - You are about to drop the column `id_cctv` on the `violation` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[vlx_code]` on the table `violation` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `vlx_code` to the `violation` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "violation" DROP CONSTRAINT "violation_id_cctv_fkey";

-- AlterTable
ALTER TABLE "violation" DROP COLUMN "id_cctv",
ADD COLUMN     "vlx_code" TEXT NOT NULL,
ADD COLUMN     "vlx_type" TEXT NOT NULL DEFAULT 'Over Speed';

-- CreateIndex
CREATE UNIQUE INDEX "violation_vlx_code_key" ON "violation"("vlx_code");
