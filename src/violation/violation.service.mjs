import {
  createViolation,
  findAllViolation,
  findAllViolationPaginated,
} from "./violation.modal.mjs";

import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

export async function createNewViolation(data) {
  const { image, ...otherData } = data;

  let imagePath = null;

  if (image) {
    if (isBase64Image(image)) {
      // Jika image dalam format base64, simpan ke server
      imagePath = saveBase64Image(image);
    } else {
      // Jika image adalah URL biasa, langsung simpan ke database
      imagePath = image;
    }
  }

  const newViolation = await createViolation({
    ...otherData,
    image: imagePath,
  });

  if (!newViolation) {
    return { message: "Violation not created", status: 404 };
  }
  return { message: "Violation created", status: 201 };
}

function isBase64Image(imageString) {
  return /^data:image\/[a-zA-Z]+;base64,/.test(imageString);
}

function saveBase64Image(base64String) {
  const matches = base64String.match(/^data:(.+);base64,(.+)$/);
  if (!matches) {
    throw new Error("Invalid base64 image format");
  }

  const ext = matches[1].split("/")[1];
  const base64Data = matches[2];
  const fileName = `image_${Date.now()}_${uuidv4()}.${ext}`;
  const filePath = path.join("public", "images", fileName);

  fs.writeFileSync(filePath, base64Data, { encoding: "base64" });

  return `/images/${fileName}`;
}

export async function findAllViolationService() {
  const violation = await findAllViolation();
  if (!violation) {
    return { message: "Violation not found", status: 404 };
  }
  return { message: "Violation found", status: 200, data: violation };
}

// ============================================================
// SERVICE BARU — server-side pagination
// ============================================================
export async function findAllViolationPaginatedService({
  page,
  limit,
  search,
  dateFrom,
  dateTo,
  stations,
}) {
  const result = await findAllViolationPaginated({
    page,
    limit,
    search,
    dateFrom,
    dateTo,
    stations,
  });

  if (!result || result.data.length === 0) {
    return {
      message: "Violation not found",
      status: 404,
      data: {
        data: [],
        total: 0,
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        totalPages: 0,
      },
    };
  }

  return {
    message: "Violation found",
    status: 200,
    data: result,
  };
}
