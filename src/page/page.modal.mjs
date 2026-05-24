import prisma from "../db/index.mjs";

export async function createNewPage(data) {
    return await prisma.page.create({ data });
}

export async function findAllPage() {
    return await prisma.page.findMany();
}

export async function findPageById(id) {
    return await prisma.page.findUnique({ where: { id } });
}

export async function updatePage(id, data) {
    return await prisma.page.update({ where: { id }, data });
}

export async function deletePage(id) {
    return await prisma.page.delete({ where: { id } });
}