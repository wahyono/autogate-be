import prisma from "../db/index.mjs";

export async function validationStation(name, ip) {
  return await prisma.station.findMany({
    where: {
      OR: [{ name }, { ip }],
    },
  });
}

export async function createStation(data) {
  return await prisma.station.create({ data });
}

export async function editStation(id, data) {
  return await prisma.station.update({
    where: { id },
    data,
  });
}

export async function findStationActive() {
  return await prisma.station.findMany({
    where: { is_active: true },
    orderBy: { updated_at: "desc" },
  });
}

export async function findStationById(id) {
  return await prisma.station.findUnique({ where: { station_code: id } });
}

export async function searchStationByName(name) {
  return await prisma.station.findMany({
    where: {
      name: {
        contains: name,
        mode: "insensitive",
      },
    },
    include: {
      Cctv: true,
    },
  });
}
