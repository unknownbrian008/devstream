export default function Button({ text, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full bg-black text-white py-2 rounded hover:opacity-90"
    >
      {text}
    </button>
  );
}
