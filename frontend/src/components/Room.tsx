import { useEffect, useRef, useState } from "react";
import { useParams, useLocation } from "react-router-dom";

function Room() {
  const { room } = useParams();
  const query = new URLSearchParams(useLocation().search);
  const name = query.get("name");   
  const [messages, setMessages] = useState([]);
  const wsRef = useRef();

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");

    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          type: "join",
          payload: {
            room,
            name,
          },
        })
      );
    };

    ws.onmessage = (event) => {
      setMessages((m) => [...m, event.data]);
    };

    wsRef.current = ws;

    return () => ws.close();
  }, [room, name]);

  return (
    <div className="h-screen bg-black">
      <h2 className="text-white text-center text-xl mt-4">
        Room: {room} | User: {name}
      </h2>

      <div className="h-[85vh] overflow-y-auto">
        {messages.map((msg, i) => (
          <div key={i} className="m-8">
            <span className="bg-white text-black rounded p-4 m-8">{msg}</span>
          </div>
        ))}
      </div>

      <div className="w-full bg-white flex absolute bottom-0">
        <input
          id="msg"
          className="text w-full flex-1 p-4"
          placeholder="Enter message"
        />
        <button
          onClick={() => {
            const msg = document.getElementById("msg")?.value;
            wsRef.current?.send(
              JSON.stringify({
                type: "chat",
                payload: {
                  message: `${name}: ${msg}`,   
                },
              })
            );
          }}
          className="bg-purple-600 text-white p-4"
        >
          Send Message
        </button>
      </div>
    </div>
  );
}

export default Room;
