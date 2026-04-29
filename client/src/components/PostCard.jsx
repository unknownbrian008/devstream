export default function PostCard({ post }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h2 className="text-lg font-semibold">{post.title}</h2>

      <p className="text-gray-600 mt-2">{post.description}</p>

      <div className="flex gap-3 mt-4 text-sm text-blue-600">
        {post.githubLink && (
          <a href={post.githubLink} target="_blank" rel="noreferrer">
            GitHub
          </a>
        )}

        {post.liveLink && (
          <a href={post.liveLink} target="_blank" rel="noreferrer">
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}
