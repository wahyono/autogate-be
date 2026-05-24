import prisma from "../db/index.mjs";

export async function findUserbyUsername(username) {
  return await prisma.user.findUnique({
    where: { username },
    include: {
      role: {
        include: {
          RolePermission: {
            where: {
              status: true,
            },
            include: {
              menu: true,
            },
          },
        },
      },
    },
  });
}
