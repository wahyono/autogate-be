import prisma from "../db/index.mjs";

export async function createUser(data) {
  return await prisma.user.create({ data });
}

export async function updateUser(id, data) {
  return await prisma.user.update({ where: { id }, data });
}
export async function findAllUser() {
  const users = await prisma.user.findMany({
    orderBy: { updated_at: "desc" },
    include: { role: { select: { name: true } } },
  });

  return users.map(({ role, ...user }) => ({
    ...user,
    RoleName: role?.name || "N/A",
  }));
}

export async function findUserbyId(id) {
  return await prisma.user.findUnique({
    where: { id },
  });
}

export async function findUserValidation(username, email) {
  return await prisma.user.findMany({
    where: {
      OR: [{ username }, { email }],
    },
  });
}

export async function patchUser(id, data) {
  return await prisma.user.update({ where: { id }, data });
}

export async function findUserbyUsername(username) {
  const users = await prisma.user.findUnique({
    where: { username },
    include: { role: { select: { name: true } } },
  });

  return users;
}
