import { changePasswordService } from "./change.password.service.mjs";
import express from "express";

const router = express.Router();
router.put("/password/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    console.log(data);
    console.log(id);
    const user = await changePasswordService(id, data);
    res.status(user.status).json({ message: user.message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
