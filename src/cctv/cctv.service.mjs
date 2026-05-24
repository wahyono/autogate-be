import { createCctv, editCctv, deleteCctv } from "./cctv.modal.mjs";

export async function createCctvService(data) {
  const cctv = await createCctv(data);
  if (!cctv) {
    return { message: "CCTV not created", status: 404 };
  }
  return { message: "CCTV created", status: 201 };
}

export async function editCctvService(id, data) {
  const updateCctv = await editCctv(id, data);
  if (!updateCctv) {
    return { message: "CCTV not edited", status: 404 };
  }
  return { message: "CCTV edited", status: 200 };
}

export async function deleteCctvService(id) {
  const cctv = await deleteCctv(id);
  if (!cctv) {
    return { message: "CCTV not deleted", status: 404 };
  }
  return { message: "CCTV deleted", status: 200 };
}
