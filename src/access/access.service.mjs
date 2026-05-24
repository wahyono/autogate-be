import {
  findAccessbyRoleId,
  createAccess,
  updateAccess,
  upsertAccess,
  findAccessbyID,
} from "./access.modal.mjs";

export async function createAccessService(id_role, id_pages) {
  if (!Array.isArray(id_pages)) {
    throw new Error("id_pages must be an array");
  }

  // Map the data for bulk insert or processing
  const data = id_pages.map((id_page) => ({
    id_role,
    id_page: id_page.toString(),
  }));

  const access = await createAccess(data);
  return { message: "Access created successfully", status: 201, data: access };
}

export async function findAccessbyRoleIdService(id_role) {
  const access = await findAccessbyRoleId(id_role);
  return { message: "Access found successfully", status: 200, data: access };
}

export async function updateAccessService(id_role, id_menus, statuses) {
  if (!Array.isArray(id_menus) || !Array.isArray(statuses)) {
    throw new Error("id_menus and statuses must be arrays");
  }

  if (id_menus.length !== statuses.length) {
    throw new Error("id_menus and statuses must have the same length");
  }

  // Loop through the id_menus and statuses
  for (let i = 0; i < id_menus.length; i++) {
    const id_menu = id_menus[i];
    const status = statuses[i];

    // const cekId = await findAccessbyRoleId(id_role, id_menu);
    const data = {
      id_role,
      id_menu,
      status,
    };
    console.log(data);

    const updatedAccess = await upsertAccess(data);
    // if (cekId.length === 0) {
    //   const newAccess = await createAccess(data);
    // } else {
    //   const updatedAccess = await updateAccess(data);
    // }
  }
  return { message: "Access updated successfully", status: 200 };
}

export async function findAccessbyIDService(id_role) {
  try {
    const access = await findAccessbyID(id_role);
    return { message: "Access found successfully", status: 200, data: access };
  } catch (error) {
    return { message: error.message, status: 500 };
  }
}
