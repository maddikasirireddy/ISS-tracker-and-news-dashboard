// src/hooks/useNews.js
import { useEffect, useState, useCallback } from "react";
import { fetchNews } from "../services/newsService.js";

const CACHE_KEY = "newsCache";
const CACHE_TTL = 15 * 60 * 1000; // 15 minutes

export function useNews() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("top");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      // Check cache first
      if (!forceRefresh) {
        const cached = localStorage.getItem(CACHE_KEY + "_" + category);
        if (cached) {
          const { timestamp, data } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TTL) {
            setArticles(data);
            setLoading(false);
            return;
          }
        }
      }

      // Fetch from NewsData.io
      const params = {};
      if (category && category !== "top") {
        params.category = category;
      }

      const result = await fetchNews(params);
      const rawData = result.results || [];
      
      // Deduplicate by title to prevent wire service repeats
      const seenTitles = new Set();
      const uniqueData = rawData.filter(article => {
        const title = article.title?.toLowerCase().trim();
        if (!title || seenTitles.has(title)) return false;
        seenTitles.add(title);
        return true;
      });

      setArticles(uniqueData);

      // Cache the results
      localStorage.setItem(
        CACHE_KEY + "_" + category,
        JSON.stringify({ timestamp: Date.now(), data: uniqueData })
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    load();
  }, [load]);

  const refreshCategory = () => load(true);

  // Derived: filter + sort
  const displayed = [...articles]
    .filter((a) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        (a.title && a.title.toLowerCase().includes(q)) ||
        (a.source_name && a.source_name.toLowerCase().includes(q)) ||
        (a.creator && a.creator.join(" ").toLowerCase().includes(q))
      );
    })
    .sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.pubDate) - new Date(a.pubDate);
      }
      return (a.source_name || "").localeCompare(b.source_name || "");
    });

  return {
    articles: displayed,
    allArticles: articles,
    category,
    setCategory,
    search,
    setSearch,
    sortBy,
    setSortBy,
    loading,
    error,
    refreshCategory,
  };
}
