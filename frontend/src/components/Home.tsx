import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [room, setRoom] = useState("");
  const [name, setName] = useState("");
  const [dark, setDark] = useState(true);
  const navigate = useNavigate();

  return (
    <div className={`${dark ? "bg-gray-900" : "bg-gray-100"} h-screen flex flex-col items-center justify-center`}>
      
      {/* Header with theme toggle */}
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setDark(!dark)}
          className="p-2 rounded-full border bg-white"
        >
          {dark ? "☀️" : "🌙"}
        </button>
      </div>

      <p className={`text-2xl font-bold mb-6 ${dark ? "text-white" : "text-gray-800"}`}>
        Let’s Connect 
      </p>

      {/* Anime Character */}
      <div className="absolute bottom-5 left-5 opacity-80 pointer-events-none">
        <img
  src="image.png"
  alt="anime character"
  className="w-32 md:w-48 animate-bounce"
/>

      </div>

      {/* Form */}
      <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-xl shadow-lg">
        <input
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-64 rounded focus:outline-none"
        />
        <input
          placeholder="Enter room name"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          className="border p-2 w-64 rounded focus:outline-none"
        />

        <div className="flex gap-4 mt-2">
          <button
            onClick={() => navigate(`/room/${room}?name=${name}`)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Create Room
          </button>
          <button
            onClick={() => navigate(`/room/${room}?name=${name}`)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Join Room
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
