import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-6 py-4 border-b bg-white">
      <Link to="/" className="text-xl font-bold">
        DevStream
      </Link>

      <div className="flex gap-4 items-center">
        <Link to="/" className="text-gray-600 hover:text-black">
          Feed
        </Link>

        <Link to="/create" className="text-gray-600 hover:text-black">
          Create
        </Link>

        <Link
          to="/login"
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
