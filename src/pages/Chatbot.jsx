// src/pages/Chatbot.jsx
import React, { useState, useEffect, useRef, useContext } from "react";
import { useChat } from "../hooks/useChat.js";
import { useISS } from "../hooks/useISS.js";
import { useNews } from "../hooks/useNews.js";
import { ToastContext } from "../context/ToastContext.jsx";

export default function Chatbot() {
  const { messages, sendMessage, clearChat, isTyping } = useChat();
  const { positions, speeds, locationName, astronauts } = useISS();
  const { articles } = useNews();
  const { addToast } = useContext(ToastContext);
  
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const latest = positions[0];
    const dashboardContext = {
      lat: latest?.lat,
      lng: latest?.lng,
      speed: speeds[0]?.value,
      locationName: locationName,
      astronautCount: astronauts?.length,
      trackedPositions: positions?.length,
      articleCount: articles?.length,
      newsSummaries: articles?.slice(0, 5).map(a => a.title).join(", ")
    };

    const text = input;
    setInput("");
    await sendMessage(text, dashboardContext);
  };

  return (
    <>
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        {open ? "✕" : "💬"}
      </button>

      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <span>Mission Assistant</span>
            <button 
              className="btn btn-sm" 
              style={{ fontSize: '.7rem', padding: '.2rem .5rem' }} 
              onClick={() => { clearChat(); addToast("Chat cleared"); }}
            >
              Clear
            </button>
          </div>

          <div className="chat-messages">
            {messages.length === 0 && (
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '.8rem', marginTop: '1rem' }}>
                Ask me about ISS position, speed, or recent news!
              </p>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`chat-bubble ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {isTyping && (
              <div className="chat-bubble assistant" style={{ fontStyle: 'italic', opacity: 0.7 }}>
                Typing...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input-row" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">Send</button>
          </form>
        </div>
      )}
    </>
  );
}
