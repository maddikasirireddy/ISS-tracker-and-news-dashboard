// src/services/newsService.js
// Using NewsData.io API (the pub_ key format)
import axios from "axios";

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export async function fetchNews(params = {}) {
  const url = "https://newsdata.io/api/1/latest";
  const { data } = await axios.get(url, {
    params: {
      apikey: API_KEY,
      language: "en",
      size: 10,
      ...params,
    },
  });
  // newsdata.io returns { status, totalResults, results: [...] }
  return data;
}
