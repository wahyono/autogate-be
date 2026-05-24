import { getPages, createNewPageService, updatePageService, deletePageService } from "./page.service.mjs";
import express from "express";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const pages = await getPages();
        if(pages.status === 200) {
            res.status(200).json({ message: pages.message, data: pages.data });
        }
        else if(pages.status === 404) {
            res.status(404).json({ message: pages.message });
        }else{
            res.status(pages.status).json({ message: pages.message });}
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const data = req.body;
        const pages = await createNewPageService(data);
        res.status(201).json({ message: "Page created successfully", data: pages });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const pages = await updatePageService(id, data);
        res.status(200).json({ message: "Page updated successfully", data: pages });
    }
    catch (error) {
        res.status(400).json({ error: "Bad request" });
    }
})

router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        await deletePageService(id);
        res.status(204);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
})
export default router;