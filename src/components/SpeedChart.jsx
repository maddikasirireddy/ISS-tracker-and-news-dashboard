// src/components/SpeedChart.jsx
import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

export default function SpeedChart({ speeds }) {
  const labels = speeds.map((s) => {
    const d = new Date(s.time * 1000);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }).reverse();

  const values = speeds.map((s) => s.value).reverse();

  const data = {
    labels,
    datasets: [
      {
        label: "ISS Speed (km/h)",
        data: values,
        borderColor: "#e74c3c",
        backgroundColor: "rgba(231,76,60,0.08)",
        tension: 0.3,
        pointRadius: 2,
        pointBackgroundColor: "#e74c3c",
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top",
        labels: { font: { size: 11, family: "Inter" }, usePointStyle: true, boxWidth: 8 },
      },
      tooltip: { mode: "index", intersect: false },
    },
    scales: {
      x: {
        ticks: { font: { size: 9 }, maxRotation: 45, autoSkip: true, maxTicksLimit: 8 },
        grid: { display: false },
      },
      y: {
        ticks: { font: { size: 10 } },
        grid: { color: "rgba(128,128,128,0.1)" },
      },
    },
    animation: { duration: 600 },
  };

  return (
    <div style={{ height: "280px", width: "100%" }}>
      <Line data={data} options={options} />
    </div>
  );
}
