// src/utils/formatDate.js
export function formatTimestamp(ts) {
  const d = new Date(ts * 1000);
  return d.toLocaleString(undefined, {
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatShortTime(ts) {
  const d = new Date(ts * 1000);
  return d.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
