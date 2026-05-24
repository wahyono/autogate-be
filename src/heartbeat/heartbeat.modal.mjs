import prisma from "../db/index.mjs";

export async function findStationById(station_code) {
  return await prisma.station.findUnique({ where: { station_code } });
}

export async function createHeartbeat(stationId) {
  return await prisma.logConnectivity.create({
    data: { stationId, status: true },
  });
}

export async function updateStatusStation(id, data) {
  return await prisma.station.update({ where: { id }, data });
}
