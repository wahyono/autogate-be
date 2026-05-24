import express from "express";
import { heartbeatService } from "./heartbeat.service.mjs";

const router = express.Router();

router.post("/", async (req, res) => {
  const data = req.body;

  try {
    const heartbeat = await heartbeatService(data);
    res.status(heartbeat.status).json({ message: heartbeat.message });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
