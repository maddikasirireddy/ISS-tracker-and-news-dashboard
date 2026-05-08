// src/App.jsx
import React from "react";
import Header from "./components/Header.jsx";
import IssTracker from "./pages/IssTracker.jsx";
import NewsDashboard from "./pages/NewsDashboard.jsx";
import Chatbot from "./pages/Chatbot.jsx";

export default function App() {
  return (
    <div className="dashboard">
      <Header />
      <div className="dashboard-content">
        <IssTracker />
        <NewsDashboard />
      </div>
      <Chatbot />
    </div>
  );
}
