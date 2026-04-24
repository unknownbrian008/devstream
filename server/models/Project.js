// server/models/Project.js
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  userId: String,
  title: String,
  description: String,
  githubLink: String,
  liveLink: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Project", projectSchema);
