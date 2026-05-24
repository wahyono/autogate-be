import {
  createUserService,
  findAllUserService,
  updateUserService,
  findUserbyIdService,
  findUserbyUsernameService,
} from "./user.sevice.mjs";
import express from "express";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const user = await createUserService(data);
    res.status(user.status).json({ message: user.message });
  } catch (error) {
    res.status(500).json({ error: "internal server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const data = req.body;
    const user = await updateUserService(id, data);
    res.status(user.status).json({ message: user.message });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const users = await findAllUserService();
    res.status(users.status).json({ message: users.message, data: users.data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await findUserbyIdService(id);
    res.status(user.status).json({ message: user.message, data: user.data });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const user = await updateUserService(id, data);
    res.status(user.status).json({ message: user.message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/username/:username", async (req, res) => {
  try {
    const username = req.params.username;
    const user = await findUserbyUsernameService(username);
    res.status(user.status).json({ message: user.message, data: user.data });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
