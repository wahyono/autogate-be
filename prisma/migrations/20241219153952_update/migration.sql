-- DropForeignKey
ALTER TABLE "RolePermission" DROP CONSTRAINT "RolePermission_id_page_fkey";

-- DropForeignKey
ALTER TABLE "RolePermission" DROP CONSTRAINT "RolePermission_id_role_fkey";

-- AlterTable
ALTER TABLE "RolePermission" ALTER COLUMN "id_role" DROP NOT NULL,
ALTER COLUMN "id_page" DROP NOT NULL,
ALTER COLUMN "is_create" SET DEFAULT false,
ALTER COLUMN "is_delete" SET DEFAULT false,
ALTER COLUMN "is_read" SET DEFAULT false,
ALTER COLUMN "is_update" SET DEFAULT false;

-- AddForeignKey
ALTER TABLE "RolePermission" ADD CONSTRAINT "RolePermission_id_role_fkey" FOREIGN KEY ("id_role") REFERENCES "Role"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RolePermission" ADD CONSTRAINT "RolePermission_id_page_fkey" FOREIGN KEY ("id_page") REFERENCES "Page"("id") ON DELETE SET NULL ON UPDATE CASCADE;
