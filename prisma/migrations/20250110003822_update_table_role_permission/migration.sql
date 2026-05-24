/*
  Warnings:

  - The `is_status` column on the `role_permission` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "role_permission" DROP COLUMN "is_status",
ADD COLUMN     "is_status" BOOLEAN;
