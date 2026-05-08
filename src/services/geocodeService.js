// src/services/geocodeService.js
import axios from "axios";

export async function reverseGeocode(lat, lng) {
  try {
    const url = "https://nominatim.openstreetmap.org/reverse";
    const { data } = await axios.get(url, {
      params: { format: "jsonv2", lat, lon: lng },
      headers: { "User-Agent": "iss-news-dashboard/1.0" },
    });

    const { address } = data;
    if (!address) return "Over ocean / remote area";

    return (
      address.city ||
      address.town ||
      address.village ||
      address.county ||
      address.state ||
      address.country ||
      "Over ocean / remote area"
    );
  } catch {
    return "Over ocean / remote area";
  }
}
