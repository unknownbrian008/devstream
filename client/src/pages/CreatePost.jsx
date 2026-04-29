import { useState } from "react";
import { createProject } from "../api";

export default function CreatePost() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    githubLink: "",
    liveLink: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createProject(form);
      alert("Project posted!");
    } catch (err) {
      alert("Failed to post project");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-96 space-y-3"
      >
        <h2 className="text-xl font-bold">Post a Project</h2>

        <input
          placeholder="Title"
          className="w-full border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          placeholder="Description"
          className="w-full border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          placeholder="GitHub Link"
          className="w-full border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, githubLink: e.target.value })
          }
        />

        <input
          placeholder="Live Demo"
          className="w-full border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, liveLink: e.target.value })
          }
        />

        <button className="w-full bg-black text-white py-2 rounded">
          Publish
        </button>
      </form>
    </div>
  );
}
