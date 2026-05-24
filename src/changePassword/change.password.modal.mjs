import prisma from "../db/index.mjs";

export async function changePassword(id, data) {
  return await prisma.user.update({ where: { id }, data });
}

export async function findUserByIdForNewPassword(id) {
  return await prisma.user.findUnique({ where: { id } });
}
