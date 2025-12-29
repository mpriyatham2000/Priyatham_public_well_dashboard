import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { SensorData } from "./types";

// Helper to download CSV
const downloadCSV = (data: SensorData[]) => {
  const headers = ["Timestamp", "Pressure (bar)", "Temperature (°C)", "Flow (L/s)"];
  const rows = data.map(d => [d.timestamp, d.pressure, d.temperature, d.flow].join(","));
  const csvContent = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "sensor_data.csv";
  a.click();
  URL.revokeObjectURL(url);
};

function App() {
  const [data, setData] = useState<SensorData[]>([]);
  const [isRunning, setIsRunning] = useState(true);

  // Generate random sensor data
  const generateRandomData = (): SensorData => {
    const now = new Date();
    return {
      timestamp: now.toLocaleTimeString(),
      pressure: parseFloat((Math.random() * 100).toFixed(2)),
      temperature: parseFloat((20 + Math.random() * 15).toFixed(2)),
      flow: parseFloat((Math.random() * 50).toFixed(2)),
    };
  };

  // Update data every 2 seconds if running
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev, generateRandomData()];
        return newData.slice(-20);
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [isRunning]);

  // Latest values for cards
  const latest = data[data.length - 1] || { pressure: 0, temperature: 0, flow: 0 };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Welcome Priyatham</h1>

      {/* Cards for current values */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div style={{ flex: 1, padding: "20px", borderRadius: "10px", background: "#f0f0f0", textAlign: "center" }}>
          <h3>Pressure</h3>
          <p style={{ fontSize: "24px" }}>{latest.pressure} bar</p>
        </div>
        <div style={{ flex: 1, padding: "20px", borderRadius: "10px", background: "#f0f0f0", textAlign: "center" }}>
          <h3>Temperature</h3>
          <p style={{ fontSize: "24px" }}>{latest.temperature} °C</p>
        </div>
        <div style={{ flex: 1, padding: "20px", borderRadius: "10px", background: "#f0f0f0", textAlign: "center" }}>
          <h3>Flow</h3>
          <p style={{ fontSize: "24px" }}>{latest.flow} L/s</p>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setIsRunning(!isRunning)}
          style={{ padding: "10px 20px", marginRight: "10px", borderRadius: "5px", cursor: "pointer" }}
        >
          {isRunning ? "Pause" : "Resume"}
        </button>
        <button
          onClick={() => downloadCSV(data)}
          style={{ padding: "10px 20px", borderRadius: "5px", cursor: "pointer" }}
        >
          Download CSV
        </button>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" />
          <YAxis />
          <Tooltip
            formatter={(value: number, name: string) => {
              if (name === "pressure") return [`${value} bar`, "Pressure"];
              if (name === "temperature") return [`${value} °C`, "Temperature"];
              if (name === "flow") return [`${value} L/s`, "Flow"];
              return [value, name];
            }}
          />
          <Legend />
          <Line type="monotone" dataKey="pressure" stroke="#8884d8" />
          <Line type="monotone" dataKey="temperature" stroke="#82ca9d" />
          <Line type="monotone" dataKey="flow" stroke="#ffc658" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default App;
