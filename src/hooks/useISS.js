// src/hooks/useISS.js
import { useEffect, useRef, useState, useCallback } from "react";
import { fetchISSPosition, fetchPeopleInSpace } from "../services/issService.js";
import { reverseGeocode } from "../services/geocodeService.js";
import { calculateSpeed } from "../utils/haversine.js";

export function useISS() {
  const [positions, setPositions] = useState([]);
  const [speeds, setSpeeds] = useState([]);
  const [locationName, setLocationName] = useState("Resolving…");
  const [astronauts, setAstronauts] = useState([]);
  const [error, setError] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const intervalRef = useRef(null);
  const positionsRef = useRef([]);

  const fetchAndStore = useCallback(async () => {
    try {
      setError(null);
      const pos = await fetchISSPosition();

      positionsRef.current = [pos, ...positionsRef.current].slice(0, 15);
      const newPositions = positionsRef.current;
      setPositions([...newPositions]);

      // Speed calculation
      if (newPositions.length >= 2) {
        const [newer, older] = newPositions;
        const dt = newer.timestamp - older.timestamp;
        if (dt > 0) {
          const sp = calculateSpeed(older, newer, dt);
          setSpeeds((prev) => [{ value: sp, time: newer.timestamp }, ...prev].slice(0, 30));
        }
      }

      // Reverse geocode
      const name = await reverseGeocode(pos.lat, pos.lng);
      setLocationName(name);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  // Auto-refresh every 15s
  useEffect(() => {
    fetchAndStore();
    if (autoRefresh) {
      intervalRef.current = setInterval(fetchAndStore, 15000);
    }
    return () => clearInterval(intervalRef.current);
  }, [autoRefresh, fetchAndStore]);

  // Astronauts — refresh every 60s
  useEffect(() => {
    const loadAstronauts = async () => {
      try {
        const ppl = await fetchPeopleInSpace();
        setAstronauts(ppl);
      } catch (e) {
        console.error("Astronaut fetch error:", e);
      }
    };
    loadAstronauts();
    const id = setInterval(loadAstronauts, 60000);
    return () => clearInterval(id);
  }, []);

  const manualRefresh = () => fetchAndStore();
  const toggleAutoRefresh = () => setAutoRefresh((a) => !a);

  return {
    positions,
    speeds,
    locationName,
    astronauts,
    error,
    autoRefresh,
    manualRefresh,
    toggleAutoRefresh,
  };
}
