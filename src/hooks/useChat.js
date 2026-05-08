// src/hooks/useChat.js
import { useState, useEffect } from "react";

const STORAGE_KEY = "chatMessages";
const MAX_MESSAGES = 30;

const ALLOWED_KEYWORDS = [
  "iss", "position", "speed", "trajectory", "astronaut", "crew",
  "news", "article", "headline", "summary", "location", "latitude",
  "longitude", "orbit", "space", "station", "tracked",
];

function isAllowed(question) {
  const q = question.toLowerCase();
  return ALLOWED_KEYWORDS.some((kw) => q.includes(kw));
}

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setMessages(JSON.parse(stored));
    } catch { /* ignore */ }
  }, []);

  // Persist on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-MAX_MESSAGES)));
  }, [messages]);

  async function sendMessage(userText, dashboardContext = {}) {
    const userMsg = { role: "user", content: userText };
    setMessages((m) => [...m, userMsg]);

    if (!isAllowed(userText)) {
      const reply = {
        role: "assistant",
        content: "I can only answer using ISS tracker and dashboard news data.",
      };
      setMessages((m) => [...m, reply]);
      return;
    }

    setIsTyping(true);

    try {
      // Build a context-aware prompt
      const contextStr = JSON.stringify(dashboardContext, null, 2);
      const systemPrompt = `You are a dashboard assistant. Answer ONLY using the following dashboard data. Do not use general knowledge.\n\nDashboard Data:\n${contextStr}\n\nUser question: ${userText}`;

      const response = await fetch(
        "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
        {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${import.meta.env.VITE_HF_TOKEN}`
          },
          body: JSON.stringify({
            inputs: `<s>[INST] ${systemPrompt} [/INST]`,
            parameters: { max_new_tokens: 200, temperature: 0.3 },
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Model unavailable");
      }

      const data = await response.json();
      let answer = "";

      if (Array.isArray(data) && data[0]?.generated_text) {
        // Extract only the model's reply after [/INST]
        const full = data[0].generated_text;
        const instEnd = full.lastIndexOf("[/INST]");
        answer = instEnd !== -1 ? full.slice(instEnd + 7).trim() : full.trim();
      } else {
        answer = "I couldn't generate a response. Please try again.";
      }

      setMessages((m) => [...m, { role: "assistant", content: answer }]);
    } catch (err) {
      // Fallback: provide a data-based answer without the model
      const fallback = generateLocalAnswer(userText, dashboardContext);
      setMessages((m) => [...m, { role: "assistant", content: fallback }]);
    } finally {
      setIsTyping(false);
    }
  }

  function clearChat() {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  return { messages, sendMessage, clearChat, isTyping };
}

// Local fallback answers using dashboard data
function generateLocalAnswer(question, ctx) {
  const q = question.toLowerCase();

  if (q.includes("speed") && ctx.speed !== undefined) {
    return `The ISS is currently traveling at approximately ${ctx.speed} km/h.`;
  }
  if ((q.includes("position") || q.includes("location") || q.includes("latitude")) && ctx.lat !== undefined) {
    return `The ISS is at latitude ${ctx.lat}, longitude ${ctx.lng}. Nearest place: ${ctx.locationName || "unknown"}.`;
  }
  if ((q.includes("astronaut") || q.includes("crew")) && ctx.astronautCount !== undefined) {
    return `There are currently ${ctx.astronautCount} people in space.`;
  }
  if (q.includes("tracked") && ctx.trackedPositions !== undefined) {
    return `We are tracking ${ctx.trackedPositions} ISS positions out of a maximum of 15.`;
  }
  if ((q.includes("news") || q.includes("article") || q.includes("headline")) && ctx.articleCount !== undefined) {
    return `The dashboard is currently showing ${ctx.articleCount} news articles.`;
  }

  return "I can answer questions about the ISS position, speed, astronauts, and dashboard news data. Try asking about one of those topics!";
}
