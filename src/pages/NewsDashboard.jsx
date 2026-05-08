// src/pages/NewsDashboard.jsx
import React, { useState } from "react";
import { useNews } from "../hooks/useNews.js";
import { useISS } from "../hooks/useISS.js";
import NewsCard from "../components/NewsCard.jsx";
import NewsChart from "../components/NewsChart.jsx";

export default function NewsDashboard() {
  const {
    articles,
    allArticles,
    category,
    setCategory,
    search,
    setSearch,
    sortBy,
    setSortBy,
    loading,
    refreshCategory,
  } = useNews();

  const { astronauts } = useISS();
  const [filterSource, setFilterSource] = useState(null);
  const [activeArticleIndex, setActiveArticleIndex] = useState(null);

  const displayedArticles = filterSource
    ? articles.filter(a => a.source_name === filterSource)
    : articles;

  // newsdata.io specific categories
  const categories = [
    "top", "business", "entertainment", "environment", 
    "food", "health", "politics", "science", 
    "sports", "technology", "world"
  ];

  return (
    <section>
      <div className="section-header">
        <h2 className="section-title">Breaking News</h2>
        <div className="flex" style={{ gap: '.5rem' }}>
          <select 
            className="btn btn-sm" 
            value={category} 
            onChange={(e) => {
              setCategory(e.target.value);
              setActiveArticleIndex(null);
            }}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
          <button className="btn btn-sm" onClick={refreshCategory} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Search title, source, creator..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="source">Sort by Source</option>
        </select>
      </div>

      <div className="iss-grid">
        <div className="card" style={{ maxHeight: '600px', overflowY: 'auto', border: 'none', background: 'transparent', boxShadow: 'none', padding: 0 }}>
          {filterSource && (
            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-card)', padding: '.5rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
              <span style={{ fontSize: '.8rem', color: 'var(--text-secondary)' }}>
                Filtering by: <strong>{filterSource}</strong>
              </span>
              <button className="btn btn-sm" onClick={() => setFilterSource(null)}>Clear Filter</button>
            </div>
          )}
          
          <div className="news-list" style={{ display: 'flex', flexDirection: 'column' }}>
            {loading && articles.length === 0 ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="skeleton skeleton-card" style={{ borderRadius: 'var(--radius-sm)', marginBottom: '0.5rem', height: '64px' }}></div>
              ))
            ) : displayedArticles.length > 0 ? (
              displayedArticles.slice(0, 20).map((article, index) => (
                <NewsCard 
                  key={article.article_id || index} 
                  article={article} 
                  isActive={activeArticleIndex === index}
                  onClick={() => setActiveArticleIndex(index)}
                />
              ))
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                <p style={{ color: 'var(--text-secondary)' }}>No articles found in this category.</p>
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <h3 className="section-title" style={{ fontSize: ".9rem" }}>News Distribution</h3>
          <NewsChart 
            articles={allArticles} 
            onSliceClick={(source) => setFilterSource(source)} 
          />
          <p style={{ fontSize: '.7rem', color: 'var(--text-secondary)', marginTop: '1rem', textAlign: 'center' }}>
            Click a slice to filter articles by source
          </p>
          
          <div style={{ marginTop: "2rem" }}>
            <h3 className="section-title" style={{ fontSize: ".9rem" }}>Astronauts in Space</h3>
            <div className="astronaut-grid" style={{ gridTemplateColumns: '1fr' }}>
              {astronauts && astronauts.length > 0 ? (
                astronauts.slice(0, 5).map((person, i) => (
                  <div key={i} className="astronaut-item" style={{ marginBottom: '.4rem' }}>
                    <div className="astronaut-avatar">{person.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '.8rem' }}>{person.name}</div>
                      <div style={{ fontSize: '.65rem', color: 'var(--text-secondary)' }}>{person.craft}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="skeleton skeleton-line" style={{ width: '100%', height: '40px' }}></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
