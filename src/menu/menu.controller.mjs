import express from "express";
import {
  findAllMenuService,
  findMenuAccassByRoleIdService,
} from "./menu.service.mjs";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const menu = await findAllMenuService();
    res.status(menu.status).json({ message: menu.message, data: menu.data });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/role/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const menu = await findMenuAccassByRoleIdService(id);
    res.status(menu.status).json({ message: menu.message, data: menu.data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
export default router;
