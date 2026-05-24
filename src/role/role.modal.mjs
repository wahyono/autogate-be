import prisma from "../db/index.mjs";

export async function findAllRole() {
  return await prisma.role.findMany({ orderBy: { updated_at: "desc" } });
}

export async function findRoleById(id) {
  return await prisma.role.findUnique({ where: { id } });
}

export async function createRole(data) {
  return await prisma.role.create({ data });
}

export async function updateRole(id, data) {
  return await prisma.role.update({ where: { id }, data });
}

export async function deleteRole(id) {
  return await prisma.role.delete({ where: { id } });
}
