// src/pages/IssTracker.jsx
import React from "react";
import { useISS } from "../hooks/useISS.js";
import ISSMap from "../components/ISSMap.jsx";
import SpeedChart from "../components/SpeedChart.jsx";

export default function IssTracker() {
  const {
    positions,
    speeds,
    locationName,
    autoRefresh,
    manualRefresh,
    toggleAutoRefresh,
  } = useISS();

  const latest = positions[0];

  return (
    <section style={{ marginBottom: "2rem" }}>
      <div className="section-header">
        <h2 className="section-title">ISS Live Tracking</h2>
        <div className="flex" style={{ gap: ".5rem" }}>
          <button className="btn btn-sm" onClick={manualRefresh}>Refresh Now</button>
          <button 
            className={`btn btn-sm ${autoRefresh ? 'btn-primary' : ''}`} 
            onClick={toggleAutoRefresh}
          >
            Auto-Refresh: {autoRefresh ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-label">Latitude / Longitude</div>
          <div className="stat-value">
            {latest ? `${latest.lat.toFixed(3)}, ${latest.lng.toFixed(3)}` : "---"}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Speed</div>
          <div className="stat-value">
            {speeds.length > 0 ? `${speeds[0].value.toFixed(2)} km/h` : "Calculating..."}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Nearest Place</div>
          <div className="stat-value">{locationName}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Tracked Positions</div>
          <div className="stat-value">{positions.length} / 15</div>
        </div>
      </div>

      <div className="iss-grid">
        <div className="card" style={{ padding: "0" }}>
          <ISSMap positions={positions} />
        </div>
        <div className="card">
          <h3 className="section-title" style={{ fontSize: ".9rem" }}>ISS Speed Trend</h3>
          <SpeedChart speeds={speeds} />
        </div>
      </div>
    </section>
  );
}
