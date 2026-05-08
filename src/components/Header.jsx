// src/components/Header.jsx
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

export default function Header() {
  const { theme, toggle } = useContext(ThemeContext);

  return (
    <header className="dashboard-header">
      <div>
        <div className="label">Mission Control Dashboard</div>
        <h1>Real-Time ISS and News Intelligence</h1>
      </div>
      <button className="btn" onClick={toggle}>
        Switch to {theme === "dark" ? "Light" : "Dark"}
      </button>
    </header>
  );
}
