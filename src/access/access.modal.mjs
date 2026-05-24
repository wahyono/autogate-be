import prisma from "../db/index.mjs";
export async function findAccessbyRoleId(id_role, id_menu) {
  return await prisma.rolePermission.findMany({ where: { id_role, id_menu } });
}

export async function updateAccess() {
  return await prisma.rolePermission.update({
    where: {
      id_role_id_menu: {
        id_role: id_role,
        id_menu: id_menu,
      },
    },
  });
}

export async function createAccess(data) {
  return await prisma.rolePermission.create({
    data,
  });
}

export async function upsertAccess(data) {
  // Cari data yang sesuai dengan id_role dan id_menu
  const existingRecord = await prisma.rolePermission.findFirst({
    where: {
      id_menu: data.id_menu,
      id_role: data.id_role,
    },
  });

  if (existingRecord) {
    // Jika ditemukan, lakukan update
    return prisma.rolePermission.update({
      where: { id: existingRecord.id },
      data: { status: data.status },
    });
  } else {
    // Jika tidak ditemukan, lakukan create
    return prisma.rolePermission.create({
      data: {
        id_menu: data.id_menu,
        id_role: data.id_role,
        status: data.status,
      },
    });
  }
}

export async function findAccessbyID(id_role) {
  const menus = await prisma.menu.findMany({
    select: {
      id: true,
      title: true,
      menu_index: true,
      parent: true,
    },
    orderBy: {
      menu_index: "asc",
    },
  });

  const rolePermissions = await prisma.rolePermission.findMany({
    where: { id_role },
    select: {
      id_menu: true,
      status: true,
    },
  });

  const rolePermissionsMap = new Map(
    rolePermissions.map((rp) => [rp.id_menu, rp.status])
  );

  if (!menus || menus.length === 0) {
    return { message: "Menu not found", status: 404 };
  }

  const menuMap = new Map();
  const structuredMenu = [];

  menus.forEach((menu) => {
    menuMap.set(menu.id, {
      id: menu.id, // Include the id here
      title: menu.title,
      status: rolePermissionsMap.get(menu.id) ?? false,
      items: [],
    });
  });

  menus.forEach((menu) => {
    if (menu.parent) {
      structuredMenu.push(menuMap.get(menu.id));
    } else {
      const parentMenu = menus.find(
        (p) => p.menu_index === menu.menu_index && p.parent
      );
      if (parentMenu) {
        menuMap.get(parentMenu.id).items.push(menuMap.get(menu.id));
      }
    }
  });

  return structuredMenu;
}
