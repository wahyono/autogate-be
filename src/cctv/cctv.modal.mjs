import prisma from "../db/index.mjs";

export async function createCctv(data) {
  return await prisma.cctv.create({ data });
}

export async function editCctv(id, data) {
  return await prisma.cctv.update({
    where: { id },
    data,
  });
}

export async function deleteCctv(id) {
  return await prisma.cctv.delete({ where: { id } });
}
