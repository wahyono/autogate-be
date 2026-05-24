import {
  createAccessService,
  findAccessbyRoleIdService,
  updateAccessService,
  findAccessbyIDService,
} from "./access.service.mjs";
import express from "express";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { id_role, id_menu, status } = req.body;

    if (!id_role || !Array.isArray(id_menu) || !Array.isArray(status)) {
      return res.status(400).json({ message: "Invalid input format" });
    }

    if (id_menu.length !== status.length) {
      return res
        .status(400)
        .json({ message: "id_menu and statuses length must match" });
    }

    const access = await updateAccessService(id_role, id_menu, status);
    res
      .status(200)
      .json({ message: "Access updated successfully", data: access });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const access = await findAccessbyIDService(id);
    if (access.status === 200) {
      res.status(200).json({ message: access.message, data: access.data });
    } else if (access.status === 404) {
      res.status(404).json({ message: access.message });
    } else {
      res.status(access.status).json({ message: access.message });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
