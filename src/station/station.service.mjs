import {
  validationStation,
  findStationActive,
  searchStationByName,
  createStation,
  editStation,
  findStationById,
} from "./station.modal.mjs";

export async function createNewStationService(data) {
  const validation = await validationStation(data.name, data.ip);
  if (validation.length > 0) {
    return { message: "data already exists", status: 409 };
  } else if (validation.length === 0) {
    const newStation = await createStation(data);
    if (!newStation) {
      return { message: "Station not created", status: 404 };
    }
    return { message: "Station created", status: 201, data: newStation };
  }
}

export async function editStationService(id, data) {
  const updateStation = await editStation(id, data);
  if (!updateStation) {
    return { message: "Station not edited", status: 404 };
  }
  return { message: "Station edited", status: 200 };
}

export async function findAllStationActiveService() {
  const stations = await findStationActive();
  if (stations.length === 0) {
    return { message: "Station not found", status: 404 };
  }
  return { message: "Station found", status: 200, data: stations };
}

export async function searchStationByNameService(name) {
  const station = await searchStationByName(name);
  if (station.length === 0) {
    return { message: "Station not found", status: 404 };
  }
  return { message: "Station found", status: 200, data: station };
}

export async function findStationByIdService(id) {
  const station = await findStationById(id);
  if (!station) {
    return { message: "Station not found", status: 404 };
  }
  return { message: "Station found", status: 200, data: station };
}
