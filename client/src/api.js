// client/src/api.js
import axios from "axios";

const API = "http://localhost:5000/api";

export const login = (data) => axios.post(`${API}/auth/login`, data);
export const register = (data) => axios.post(`${API}/auth/register`, data);
export const getProjects = () => axios.get(`${API}/projects`);
export const createProject = (data) => axios.post(`${API}/projects`, data);


// Simple Feed UI
import { useEffect, useState } from "react";
import { getProjects } from "../api";

export default function Feed() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProjects().then(res => setProjects(res.data));
  }, []);

  return (
    <div>
      <h1>DevStream Feed</h1>

      {projects.map(p => (
        <div key={p._id}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  );
}
