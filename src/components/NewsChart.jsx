// src/components/NewsChart.jsx
import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function NewsChart({ articles, onSliceClick }) {
  // Count articles per source
  const counts = {};
  articles.forEach((a) => {
    const name = a.source_name || "Other";
    counts[name] = (counts[name] || 0) + 1;
  });

  const labels = Object.keys(counts);
  const data = Object.values(counts);

  const colors = [
    "#e74c3c", "#3498db", "#2ecc71", "#f39c12", "#9b59b6",
    "#1abc9c", "#e67e22", "#34495e", "#e91e63", "#00bcd4",
  ];

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: labels.map((_, i) => colors[i % colors.length]),
        borderWidth: 0,
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
        labels: { font: { size: 11, family: "Inter" }, usePointStyle: true, boxWidth: 8, padding: 12 },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.raw} articles`,
        },
      },
    },
    onClick: (_, elements) => {
      if (!elements.length || !onSliceClick) return;
      const idx = elements[0].index;
      onSliceClick(labels[idx]);
    },
  };

  if (labels.length === 0) {
    return <p style={{ color: "var(--text-secondary)", fontSize: ".85rem" }}>No data for chart</p>;
  }

  return (
    <div style={{ height: "220px", width: "100%" }}>
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
