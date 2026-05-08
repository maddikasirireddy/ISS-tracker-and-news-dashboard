// // src/services/issService.js
// import axios from "axios";

// const BASE = "http://api.open-notify.org";

// export async function fetchISSPosition() {
//   const { data } = await axios.get(`${BASE}/iss-now.json`);
//   const { latitude, longitude } = data.iss_position;
//   return {
//     lat: parseFloat(latitude),
//     lng: parseFloat(longitude),
//     timestamp: data.timestamp,
//   };
// }

// export async function fetchPeopleInSpace() {
//   const { data } = await axios.get(`${BASE}/astros.json`);
//   return data.people; // array of {name, craft}
// }
// src/services/issService.js
import axios from "axios";

// ISS live position (CORS enabled, no proxy needed)
const ISS_BASE = "https://api.wheretheiss.at/v1/satellites/25544";

// Astronauts API (Open-Notify via HTTPS Proxy)
const ASTROS_PROXY = "https://corsproxy.io/?";
const ASTROS_URL = `${ASTROS_PROXY}${encodeURIComponent("http://api.open-notify.org/astros.json")}`;

export async function fetchISSPosition() {
  try {
    const { data } = await axios.get(ISS_BASE);
    return {
      lat: parseFloat(data.latitude),
      lng: parseFloat(data.longitude),
      timestamp: data.timestamp,
    };
  } catch (error) {
    console.error("ISS Position Error:", error);
    return null;
  }
}

export async function fetchPeopleInSpace() {
  try {
    const { data } = await axios.get(ASTROS_URL);
    // corsproxy.io returns the direct response
    const contents = data;
    return contents.people || [];
  } catch (error) {
    console.error("Astronaut fetch error:", error);
    return [];
  }
}
