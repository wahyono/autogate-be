import {
  findStationById,
  createHeartbeat,
  updateStatusStation,
} from "./heartbeat.modal.mjs";

export async function heartbeatService(data) {
  const stationCode = data.stationCode;
  if (!stationCode) {
    return { message: "Station ID not found", status: 404 };
  }

  try {
    const station = await findStationById(stationCode);
    if (!station) {
      return { message: "Station not found", status: 404 };
    }

    const heartbeat = await createHeartbeat(station.id);
    if (!heartbeat) {
      return { message: "Heartbeat not created", status: 500 };
    }

    await updateStatusStation(station.id, {
      lastSeen: new Date(),
      status: true,
    });

    return { message: "Heartbeat received", status: 201 };
  } catch (error) {
    return { message: error.message, status: 500 };
  }
}
