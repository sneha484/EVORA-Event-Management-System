import { useEffect, useRef, useState } from "react";
import {
  FaComments,
  FaPaperPlane,
  FaUserCircle,
  FaCheck,
} from "react-icons/fa";

import "../styles/Chat.css";
import { api } from "../api";

function Chat() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! How can we help you with your event?",
      sender: "team",
      time: "10:30 AM",
    },
  ]);

  const messagesEndRef = useRef(null);

  // Auto scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessage = async () => {
    const text = message.trim();

    if (!text) return;

    const newMessage = {
      id: Date.now(),
      text: text,
      sender: "user",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
    try {
      const saved = await api("/assistant/", { method: "POST", body: JSON.stringify({ message: text }) });
      setMessages((prev) => [...prev, { id: saved.id, text: saved.reply, sender: "team", time: new Date(saved.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
    } catch (error) { setMessages((prev) => [...prev, { id: Date.now() + 1, text: `Please log in to save chat: ${error.message}`, sender: "team", time: "Now" }]); }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-page">

      {/* HEADER */}
      <div className="chat-header">

        <div className="chat-header-icon">
          <FaComments />
        </div>

        <div>
          <h1>Evora Chat</h1>

          <p>
            Connect with your event team
          </p>
        </div>

        <div className="online-status">
          <span></span>
          Online
        </div>

      </div>


      {/* CHAT CONTAINER */}
      <div className="chat-container">

        {/* WELCOME */}
        <div className="chat-welcome">

          <div className="chat-icon">
            <FaComments />
          </div>

          <h2>Welcome to Evora Chat</h2>

          <p>
            Chat with event managers and get help with your event planning.
          </p>

        </div>


        {/* MESSAGES */}
        <div className="chat-message-area">

          {messages.map((msg) => (

            <div
              key={msg.id}
              className={`message ${
                msg.sender === "user"
                  ? "sent"
                  : "received"
              }`}
            >

              {msg.sender === "team" && (
                <div className="message-avatar">
                  <FaComments />
                </div>
              )}

              <div className="message-content">

                {msg.sender === "team" && (
                  <strong>Evora Team</strong>
                )}

                {msg.sender === "user" && (
                  <strong>You</strong>
                )}

                <p>{msg.text}</p>

                <small>
                  {msg.time}

                  {msg.sender === "user" && (
                    <FaCheck className="message-check" />
                  )}
                </small>

              </div>

              {msg.sender === "user" && (
                <div className="message-avatar user-avatar">
                  <FaUserCircle />
                </div>
              )}

            </div>

          ))}

          <div ref={messagesEndRef}></div>

        </div>


        {/* INPUT */}
        <div className="chat-input-area">

          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button
            onClick={sendMessage}
            disabled={!message.trim()}
          >
            <FaPaperPlane />
            <span>Send</span>
          </button>

        </div>

        <div className="chat-footer-text">
          🔒 Your conversation is private and secure
        </div>

      </div>

    </div>
  );
}

export default Chat;
