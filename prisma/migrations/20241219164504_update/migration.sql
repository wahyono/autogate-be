/*
  Warnings:

  - Made the column `id_role` on table `RolePermission` required. This step will fail if there are existing NULL values in that column.
  - Made the column `id_page` on table `RolePermission` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "RolePermission" DROP CONSTRAINT "RolePermission_id_page_fkey";

-- DropForeignKey
ALTER TABLE "RolePermission" DROP CONSTRAINT "RolePermission_id_role_fkey";

-- AlterTable
ALTER TABLE "RolePermission" ALTER COLUMN "id_role" SET NOT NULL,
ALTER COLUMN "id_page" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "RolePermission" ADD CONSTRAINT "RolePermission_id_role_fkey" FOREIGN KEY ("id_role") REFERENCES "Role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RolePermission" ADD CONSTRAINT "RolePermission_id_page_fkey" FOREIGN KEY ("id_page") REFERENCES "Page"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
