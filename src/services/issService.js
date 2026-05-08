// src/services/issService.js
import axios from "axios";

const BASE = "http://api.open-notify.org";

export async function fetchISSPosition() {
  const { data } = await axios.get(`${BASE}/iss-now.json`);
  const { latitude, longitude } = data.iss_position;
  return {
    lat: parseFloat(latitude),
    lng: parseFloat(longitude),
    timestamp: data.timestamp,
  };
}

export async function fetchPeopleInSpace() {
  const { data } = await axios.get(`${BASE}/astros.json`);
  return data.people; // array of {name, craft}
}
