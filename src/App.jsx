import React, { useState } from "react";
import "./Chat.css";

export default function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = () => {
    if (!message.trim()) return;

    // add user message
    setChat([...chat, { from: "user", text: message }]);

    // clear input
    setMessage("");

    // simulate bot reply
    setTimeout(() => {
      setChat((prev) => [
        ...prev,
        { from: "bot", text: "Thanks! You said: " + message },
      ]);
    }, 500);
  };

  return (
    <div className="chat-container">
      <h2>AI Chatbot Demo</h2>

      <div className="messages">
        {chat.map((msg, i) => (
          <div key={i} className={msg.from === "user" ? "user" : "bot"}>
            {msg.text}
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          value={message}
          placeholder="Type a message..."
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

