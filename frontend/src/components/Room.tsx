import { useEffect, useRef, useState } from "react";
import { useParams, useLocation } from "react-router-dom";

interface Message {
  sender: string;
  text: string;
}

function Room() {
  const { room } = useParams();
  const query = new URLSearchParams(useLocation().search);
  const name = query.get("name") || "Guest";

  const [messages, setMessages] = useState<Message[]>([]);
  const wsRef = useRef<WebSocket | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");

    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          type: "join",
          payload: { room, name },
        })
      );
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "chat") {
          setMessages((prev) => [
            ...prev,
            { sender: data.payload.sender, text: data.payload.message },
          ]);
        } else if (data.type === "system") {
          setMessages((prev) => [
            ...prev,
            { sender: "System", text: data.payload.message },
          ]);
        }
      } catch {
        console.error("Invalid message format:", event.data);
      }
    };

    wsRef.current = ws;
    return () => ws.close();
  }, [room, name]);

  const sendMessage = () => {
    if (!inputRef.current || !inputRef.current.value.trim()) return;

    const msg = inputRef.current.value;
    wsRef.current?.send(
      JSON.stringify({
        type: "chat",
        payload: {
          sender: name,
          message: msg,
        },
      })
    );

    inputRef.current.value = "";
  };

  return (
    <div className="h-screen bg-black flex flex-col">
      <h2 className="text-white text-center text-xl mt-4">
        Room: {room} | User: {name}
      </h2>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((msg, i) => (
          <div key={i} className="m-2">
            <span className="bg-white text-black rounded p-2">
              <strong>{msg.sender}: </strong>
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="w-full bg-white flex p-2">
        <input
          ref={inputRef}
          className="flex-1 p-2 border border-gray-300 rounded"
          placeholder="Enter message"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="bg-purple-600 text-white px-4 py-2 ml-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Room;
