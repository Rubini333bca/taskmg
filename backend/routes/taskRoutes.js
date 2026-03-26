import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

// POST - Add Task
router.post("/", async (req, res) => {
    const { name, description } = req.body;

    const newTask = new Task({ name, description });
    await newTask.save();

    res.json(newTask);
});

// GET - All Tasks
router.get("/", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// DELETE - Task
router.delete("/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task Deleted" });
});

export default router;