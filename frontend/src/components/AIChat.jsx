import { useState } from "react";
import "../styles/AIChat.css";

function AIChat() {

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hello! I'm Evora AI. How can I help you?"
    }
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {

    if (input.trim() === "") return;

    const userMessage = {
      sender: "user",
      text: input
    };

    const aiMessage = {
      sender: "ai",
      text: "Thanks! This feature will be connected with Django AI backend soon."
    };

    setMessages([...messages, userMessage, aiMessage]);

    setInput("");
  };

  return (

    <div className="chat-window">

      <div className="chat-header">

        🤖 Evora AI Assistant

      </div>

      <div className="chat-body">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={msg.sender === "user" ? "user-msg" : "ai-msg"}
          >
            {msg.text}
          </div>

        ))}

      </div>

      <div className="chat-footer">

        <input
          type="text"
          placeholder="Ask anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>

  );
}

export default AIChat;