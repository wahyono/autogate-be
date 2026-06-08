import express from "express";
import {
  findAllStationActiveService,
  searchStationByNameService,
  createNewStationService,
  editStationService,
  findStationByIdService,
} from "./station.service.mjs";
import {
  proxyCctvSnapshot,
  proxyCctvStream,
} from "./cctv.proxy.mjs";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const station = await createNewStationService(data);
    res.status(station.status).json({ message: station.message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const station = await editStationService(id, data);
    res.status(station.status).json({ message: station.message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const station = await findAllStationActiveService();
    res
      .status(station.status)
      .json({ message: station.message, data: station.data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/search", async (req, res) => {
  try {
    const name = req.query.name;
    const station = await searchStationByNameService(name);
    if (station.status === 200) {
      res.status(200).json({ message: station.message, data: station.data });
    } else if (station.status === 404) {
      res.status(404).json({ message: station.message });
    } else {
      res.status(station.status).json({ message: station.message });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id/cctv/snapshot", async (req, res) => {
  try {
    const { buffer, contentType } = await proxyCctvSnapshot(req.params.id);
    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.send(buffer);
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Failed to load CCTV snapshot" });
  }
});

router.get("/:id/cctv/stream", async (req, res) => {
  try {
    await proxyCctvStream(req.params.id, req, res);
  } catch (error) {
    if (!res.headersSent) {
      res
        .status(error.status || 500)
        .json({ message: error.message || "Failed to load CCTV stream" });
    }
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const station = await findStationByIdService(id);
    res
      .status(station.status)
      .json({ message: station.message, data: station.data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
