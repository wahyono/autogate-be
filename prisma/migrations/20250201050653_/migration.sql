/*
  Warnings:

  - A unique constraint covering the columns `[url]` on the table `menu` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "menu_url_key" ON "menu"("url");
