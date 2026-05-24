import { login } from "./auth.service.mjs";
import express from "express";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { username, password } = req.body;
    const response = await login(username, password);

    if (response.status === 200) {
      res.status(200).json({
        data: response.data,
        message: response.message,
        token: response.token,
      });
    } else {
      res.status(response.status).json({ message: response.message });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
