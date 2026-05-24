/*
  Warnings:

  - You are about to drop the column `is_create` on the `role_permission` table. All the data in the column will be lost.
  - You are about to drop the column `is_delete` on the `role_permission` table. All the data in the column will be lost.
  - You are about to drop the column `is_read` on the `role_permission` table. All the data in the column will be lost.
  - You are about to drop the column `is_update` on the `role_permission` table. All the data in the column will be lost.
  - Added the required column `is_status` to the `role_permission` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "role_permission" DROP COLUMN "is_create",
DROP COLUMN "is_delete",
DROP COLUMN "is_read",
DROP COLUMN "is_update",
ADD COLUMN     "is_status" TEXT NOT NULL;
