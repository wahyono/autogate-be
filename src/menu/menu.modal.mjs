import prisma from "../db/index.mjs";

export async function findAllMenu() {
  return await prisma.menu.findMany();
}

export async function findMenuAccassByRoleId(id_role) {
  const rolePermissions = await prisma.rolePermission.findMany({
    where: {
      id_role: id_role,
      status: true,
    },
    select: {
      menu: {
        select: {
          id: true,
          title: true,
          url: true,
          icon: true,
          menu_index: true,
          parent: true,
        },
      },
    },
  });
  return rolePermissions;
}
