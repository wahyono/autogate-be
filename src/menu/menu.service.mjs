import { findAllMenu, findMenuAccassByRoleId } from "./menu.modal.mjs";

export async function findAllMenuService() {
  const menu = await findAllMenu();
  if (!menu) {
    return { message: "Menu not found", status: 404 };
  }
  return { message: "Menu found", status: 200, data: menu };
}

export async function findMenuAccassByRoleIdService(id_role) {
  const menuData = await findMenuAccassByRoleId(id_role);
  if (!menuData || menuData.length === 0) {
    return { message: "Menu not found", status: 404 };
  }

  const menuMap = {};

  menuData.forEach(({ menu }) => {
    if (menu.parent) {
      menuMap[menu.menu_index] = menuMap[menu.menu_index] || {
        title: menu.title,
        url: menu.url,
        icon: menu.icon,
        items: [],
      };
    }
  });
  menuData.forEach(({ menu }) => {
    if (!menu.parent) {
      const parent = menuMap[menu.menu_index];
      if (parent) {
        parent.items.push({
          title: menu.title,
          url: menu.url,
        });
      }
    }
  });
  return { message: "Menu found", status: 200, data: Object.values(menuMap) };
}
