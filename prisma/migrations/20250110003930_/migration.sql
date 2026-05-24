/*
  Warnings:

  - Made the column `is_status` on table `role_permission` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "role_permission" ALTER COLUMN "is_status" SET NOT NULL,
ALTER COLUMN "is_status" SET DEFAULT false;
