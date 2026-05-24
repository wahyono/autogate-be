import {
  findAllRole,
  findRoleById,
  createRole,
  updateRole,
  deleteRole,
} from "./role.modal.mjs";

export async function findAllRoleService() {
  const role = await findAllRole();
  if (!role || role.length === 0) {
    return { message: "Role not found", status: 404 };
  }
  return { message: "Role found", status: 200, data: role };
}

export async function findRoleByIdService(id) {
  const role = await findRoleById(id);
  if (!role) {
    return { message: "Role not found", status: 404 };
  }
  return { message: "Role found", status: 200, data: role };
}

export async function createRoleService(data) {
  const role = await createRole(data);
  return { message: "Role created successfully", status: 201, data: role };
}

export async function updateRoleService(id, data) {
  const role = await updateRole(id, data);
  return { message: "Role updated successfully", status: 200, data: role };
}

export async function deleteRoleService(id) {
  const role = await deleteRole(id);
  if (!role) {
    return { message: "Role not found", status: 404 };
  }
  return { message: "Role deleted successfully", status: 200 };
}
