/*
  Warnings:

  - You are about to drop the column `item_index` on the `menu` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "menu_menu_index_key";

-- AlterTable
ALTER TABLE "menu" DROP COLUMN "item_index",
ADD COLUMN     "parent" BOOLEAN NOT NULL DEFAULT false;
