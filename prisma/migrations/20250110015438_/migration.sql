/*
  Warnings:

  - You are about to drop the column `is_status` on the `role_permission` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "role_permission" DROP COLUMN "is_status",
ADD COLUMN     "status" BOOLEAN NOT NULL DEFAULT false;
