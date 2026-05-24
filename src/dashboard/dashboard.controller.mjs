import {
  getDashboardData,
  getStationSpeedsService,
  getViolationSummaryDaily,
  getViolationSummaryMonthly,
  getAllDashboardData,
} from "./dashboard.service.mjs";
import express from "express";

const router = express.Router();

router.get("/chart", async (req, res) => {
  try {
    const data = await getDashboardData();
    res.status(data.status).json({ message: data.message, data: data.data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/pie-daily", async (req, res) => {
  try {
    const data = await getViolationSummaryDaily();
    res.status(data.status).json({ message: data.message, data: data.data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/pie-monthly", async (req, res) => {
  try {
    const data = await getViolationSummaryMonthly();
    res.status(data.status).json({ message: data.message, data: data.data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/station-speeds", async (req, res) => {
  try {
    const data = await getStationSpeedsService();
    res.status(data.status).json({ message: data.message, data: data.data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/", async (req, res) => {
  try {
    const data = await getAllDashboardData();
    res.status(data.status).json({
      message: data.message,
      data1: data.data1,
      data2: data.data2,
      data3:data.data3,
      data4:data.data4
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
