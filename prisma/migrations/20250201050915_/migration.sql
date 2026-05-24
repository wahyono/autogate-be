/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `menu` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "menu_url_key";

-- CreateIndex
CREATE UNIQUE INDEX "menu_name_key" ON "menu"("name");
