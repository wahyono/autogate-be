import express from "express";
import {
  editCctvService,
  createCctvService,
  deleteCctvService,
} from "./cctv.service.mjs";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const cctv = await createCctvService(data);
    res.status(cctv.status).json({ message: cctv.message });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const cctv = await editCctvService(id, data);
    res.status(cctv.status).json({ message: cctv.message });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const cctv = await deleteCctvService(id);
    res.status(cctv.status).json({ message: cctv.message });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
