import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/tasks", taskRoutes);

// MongoDB Connection
const MONGO_URL = "mongodb://127.0.0.1:27017/taskdb";

mongoose.connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB Connected");

    // Start server ONLY after DB connects
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => {
    console.log("MongoDB Error:", err);
  });