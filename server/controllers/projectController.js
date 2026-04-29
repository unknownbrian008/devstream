import Project from "../models/Project.js";
import cloudinary from "../config/cloudinary.js";

// CREATE PROJECT WITH IMAGE
export const createProject = async (req, res) => {
  try {
    let imageUrl = "";

    if (req.file) {
      const result = await cloudinary.uploader.upload_stream(
        { folder: "devstream" },
        async (error, result) => {
          if (error) {
            return res.status(500).json(error);
          }

          imageUrl = result.secure_url;

          const project = await Project.create({
            ...req.body,
            image: imageUrl,
          });

          res.json(project);
        }
      );

      result.end(req.file.buffer);
    } else {
      const project = await Project.create(req.body);
      res.json(project);
    }
  } catch (err) {
    res.status(500).json(err);
  }
};
