import React, { useEffect, useState, useRef } from "react";

const ws = new WebSocket("ws://localhost:5000"); // change after deploy

function Chat() {
  const [status, setStatus] = useState("Connecting...");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef();

  useEffect(() => {
    ws.onopen = () => {
      ws.send(JSON.stringify({ type: "find" }));
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      switch (data.type) {
        case "searching":
          setStatus("Looking for someone...");
          break;

        case "matched":
          setStatus(" Connected");
          break;

        case "message":
          addMessage("Stranger", data.message);
          break;

        case "typing":
          setTyping(true);
          setTimeout(() => setTyping(false), 1000);
          break;

        case "partner_disconnected":
          setStatus("Partner disconnected");
          break;

        default:
          console.warn("Unknown type:", data.type);
      }
    };
  }, []);

  const addMessage = (sender, text) => {
    setMessages((prev) => [...prev, { sender, text }]);

    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleTyping = (e) => {
    setInput(e.target.value);
    ws.send(JSON.stringify({ type: "typing" }));
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    ws.send(JSON.stringify({ type: "message", message: input }));
    addMessage("You", input);
    setInput("");
  };

  const skip = () => {
    ws.send(JSON.stringify({ type: "skip" }));
    setMessages([]);
    setStatus(" Looking for someone...");
  };

  return (
    <div className="chat-container">
      <h2>{status}</h2>

      {typing && <p> Stranger is typing...</p>}

      <div className="chat-window">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={msg.sender === "You" ? "msg you" : "msg stranger"}
          >
            <b>{msg.sender}:</b> {msg.text}
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      <div className="input-area">
        <input
          value={input}
          onChange={handleTyping}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
        <button onClick={skip} className="skip">
          Skip
        </button>
      </div>
    </div>
  );
}

export default Chat;