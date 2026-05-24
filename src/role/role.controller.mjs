import express from "express";
import {
  findAllRoleService,
  findRoleByIdService,
  createRoleService,
  updateRoleService,
  deleteRoleService,
} from "./role.service.mjs";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const roles = await findAllRoleService();
    if (roles.status === 200) {
      res.status(200).json({ message: roles.message, data: roles.data });
    } else if (roles.status === 404) {
      res.status(404).json({ message: roles.message });
    } else {
      res.status(roles.status).json({ message: roles.message });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const role = await findRoleByIdService(id);
    if (role.status === 200) {
      res.status(200).json({ message: role.message, data: role.data });
    } else if (role.status === 404) {
      res.status(404).json({ message: role.message });
    } else {
      res.status(role.status).json({ message: role.message });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const role = await createRoleService(data);
    res.status(201).json({ message: "Role created successfully", data: role });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const role = await updateRoleService(id, data);
    res.status(role.status).json({ message: role.message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const role = await deleteRoleService(id);
    res.status(role.status).json({ message: role.message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
