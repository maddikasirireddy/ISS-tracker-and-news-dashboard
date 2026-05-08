// src/components/NewsCard.jsx
import React from "react";

export default function NewsCard({ article, isActive, onClick }) {
  const { title, image_url, source_name, creator, pubDate, link } = article;

  const dateStr = pubDate
    ? new Date(pubDate).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <div 
      className={`news-article ${isActive ? 'active' : ''}`} 
      onClick={() => {
        onClick();
        window.open(link, "_blank");
      }}
      style={{
        background: isActive ? 'var(--accent-light)' : 'var(--bg-card)',
        borderLeft: isActive ? '4px solid var(--accent)' : '1px solid var(--border)',
        padding: '0.75rem 1rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        marginBottom: '0.5rem',
        width: '100%'
      }}
    >
      <div style={{ position: 'relative', width: '48px', height: '48px', flexShrink: 0 }}>
        {image_url ? (
          <img
            src={image_url}
            alt={title}
            style={{ width: '100%', height: '100%', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
            onError={(e) => { e.target.src = 'https://via.placeholder.com/48?text=News'; }}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', borderRadius: 'var(--radius-sm)', background: 'var(--input-bg)', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '0.6rem', color: 'var(--text-secondary)' }}>
            NEWS
          </div>
        )}
      </div>
      
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ 
          fontSize: "0.85rem", 
          fontWeight: 700, 
          color: "var(--text)",
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          marginBottom: '2px'
        }}>
          {title}
        </div>
        <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
          {source_name && <strong>{source_name}</strong>}
          {creator && ` · ${Array.isArray(creator) ? creator.join(", ") : creator}`}
          {dateStr && ` · ${dateStr}`}
        </div>
      </div>

      <div style={{
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        background: isActive ? 'var(--accent)' : 'var(--accent-light)',
        color: isActive ? '#fff' : 'var(--accent)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.8rem',
        flexShrink: 0
      }}>
        ↗
      </div>
    </div>
  );
}
