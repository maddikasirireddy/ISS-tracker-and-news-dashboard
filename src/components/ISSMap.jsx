// src/components/ISSMap.jsx
import React, { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Tooltip, useMap } from "react-leaflet";
import L from "leaflet";

// Custom ISS icon — satellite SVG
const issIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="36" height="36">
  <circle cx="32" cy="32" r="14" fill="#e74c3c" opacity="0.9"/>
  <circle cx="32" cy="32" r="8" fill="#fff"/>
  <circle cx="32" cy="32" r="4" fill="#e74c3c"/>
  <line x1="18" y1="32" x2="4" y2="32" stroke="#e74c3c" stroke-width="3" stroke-linecap="round"/>
  <line x1="46" y1="32" x2="60" y2="32" stroke="#e74c3c" stroke-width="3" stroke-linecap="round"/>
  <line x1="32" y1="18" x2="32" y2="4" stroke="#e74c3c" stroke-width="3" stroke-linecap="round"/>
  <line x1="32" y1="46" x2="32" y2="60" stroke="#e74c3c" stroke-width="3" stroke-linecap="round"/>
</svg>`;

const issIcon = L.divIcon({
  html: issIconSvg,
  className: "",
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

// Small dot for trail positions
const dotIcon = L.divIcon({
  html: `<div style="width:8px;height:8px;border-radius:50%;background:#e74c3c;opacity:0.5;"></div>`,
  className: "",
  iconSize: [8, 8],
  iconAnchor: [4, 4],
});

// Component that re-centers the map when the ISS position changes
function RecenterMap({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    if (lat !== undefined && lng !== undefined) {
      map.setView([lat, lng], map.getZoom(), { animate: true });
    }
  }, [lat, lng, map]);
  return null;
}

export default function ISSMap({ positions }) {
  const latest = positions[0];
  const polyline = positions.map((p) => [p.lat, p.lng]);

  return (
    <div className="map-container">
      <MapContainer
        center={latest ? [latest.lat, latest.lng] : [0, 0]}
        zoom={3}
        scrollWheelZoom={true}
        zoomControl={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {latest && <RecenterMap lat={latest.lat} lng={latest.lng} />}
        {positions.map((p, i) => (
          <Marker
            key={`${p.timestamp}-${i}`}
            position={[p.lat, p.lng]}
            icon={i === 0 ? issIcon : dotIcon}
          >
            {i === 0 && (
              <Tooltip direction="top" offset={[0, -20]} permanent>
                <div style={{ fontSize: "11px", lineHeight: "1.4" }}>
                  <strong>ISS</strong><br />
                  Lat: {p.lat.toFixed(3)}<br />
                  Lng: {p.lng.toFixed(3)}<br />
                  {new Date(p.timestamp * 1000).toLocaleTimeString()}
                </div>
              </Tooltip>
            )}
          </Marker>
        ))}
        {polyline.length > 1 && (
          <Polyline positions={polyline} color="#e74c3c" weight={2} dashArray="6 4" />
        )}
      </MapContainer>
    </div>
  );
}
