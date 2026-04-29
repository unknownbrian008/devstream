import { useEffect, useState } from "react";
import { getProjects } from "../api";
import Navbar from "../components/Navbar";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getProjects().then((res) => setPosts(res.data));
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <div className="max-w-2xl mx-auto mt-6 space-y-4">
        {posts.map((post) => (
          <div key={post._id} className="bg-white p-5 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold">{post.title}</h2>
            <p className="text-gray-600 mt-2">{post.description}</p>

            <div className="flex gap-3 mt-4 text-sm text-blue-600">
              <a href={post.githubLink} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={post.liveLink} target="_blank" rel="noreferrer">
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
