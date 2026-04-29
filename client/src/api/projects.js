import API from "./axios";

// GET ALL PROJECTS
export const getProjects = () => API.get("/projects");

// CREATE PROJECT
export const createProject = (data) => API.post("/projects", data);
