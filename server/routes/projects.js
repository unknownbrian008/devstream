// server/routes/projects.js
import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// CREATE PROJECT
router.post("/", async (req, res) => {
  const project = await Project.create(req.body);
  res.json(project);
});

// GET ALL PROJECTS
router.get("/", async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
});

export default router;


// Connect Routes
import authRoutes from "./routes/auth.js";
import projectRoutes from "./routes/projects.js";

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
