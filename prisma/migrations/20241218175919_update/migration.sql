/*
  Warnings:

  - You are about to drop the column `id_permission` on the `RolePermission` table. All the data in the column will be lost.
  - You are about to drop the `Permission` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `id_page` to the `RolePermission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `is_create` to the `RolePermission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `is_delete` to the `RolePermission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `is_read` to the `RolePermission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `is_update` to the `RolePermission` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Permission" DROP CONSTRAINT "Permission_id_page_fkey";

-- DropForeignKey
ALTER TABLE "RolePermission" DROP CONSTRAINT "RolePermission_id_permission_fkey";

-- AlterTable
ALTER TABLE "RolePermission" DROP COLUMN "id_permission",
ADD COLUMN     "id_page" TEXT NOT NULL,
ADD COLUMN     "is_create" BOOLEAN NOT NULL,
ADD COLUMN     "is_delete" BOOLEAN NOT NULL,
ADD COLUMN     "is_read" BOOLEAN NOT NULL,
ADD COLUMN     "is_update" BOOLEAN NOT NULL;

-- DropTable
DROP TABLE "Permission";

-- AddForeignKey
ALTER TABLE "RolePermission" ADD CONSTRAINT "RolePermission_id_page_fkey" FOREIGN KEY ("id_page") REFERENCES "Page"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
