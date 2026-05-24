import express from "express";
import {
  createNewViolation,
  findAllViolationService,
  findAllViolationPaginatedService,
} from "./violation.service.mjs";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const violation = await createNewViolation(data);
    res.status(violation.status).json({ message: violation.message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const violation = await findAllViolationService();
    res
      .status(violation.status)
      .json({ message: violation.message, data: violation.data });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// ============================================================
// ROUTE BARU — GET /violation/paginated
// ============================================================
router.get("/paginated", async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      dateFrom,
      dateTo,
      stations, // "StationA,StationB" atau array
    } = req.query;

    // Parse stations: bisa dari query string "A,B" atau "A&stations=B"
    const stationsArray = stations
      ? Array.isArray(stations)
        ? stations
        : stations.split(",").filter(Boolean)
      : [];

    const result = await findAllViolationPaginatedService({
      page,
      limit,
      search,
      dateFrom,
      dateTo,
      stations: stationsArray,
    });

    res
      .status(result.status)
      .json({ message: result.message, data: result.data });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});
export default router;
