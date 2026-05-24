/*
  Warnings:

  - You are about to drop the column `code` on the `station` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "station_code_key";

-- AlterTable
ALTER TABLE "station" DROP COLUMN "code";
