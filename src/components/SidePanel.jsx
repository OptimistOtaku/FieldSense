import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip);

export default function SidePanel({ selected, timeIndex, setTimeIndex, ndviSeries, sensors, onSimulate }) {
  const ndvi = ndviSeries[selected?.parcelId ?? 1] || ndviSeries[1];

  const data = {
    labels: ndvi.map((_, i) => `Day ${i}`),
    datasets: [
      {
        label: "NDVI",
        data: ndvi,
        tension: 0.3,
        fill: false,
        pointRadius: 2,
      },
    ],
  };

  return (
    <div className="panel">
      <h3>FieldSense Panel</h3>

      <div className="slider-wrap">
        <label>Time: Day {timeIndex}</label>
        <input
          type="range"
          min={0}
          max={2}
          value={timeIndex}
          onChange={(e) => setTimeIndex(Number(e.target.value))}
        />
      </div>

      <div className="selected-info">
        <strong>Selected parcel:</strong> {selected ? selected.parcelId : "None"}
        <div className="sensors">
          <h4>Sensor readings</h4>
          <div>Soil moisture: {sensors[selected?.parcelId ?? 1].soil_moisture}%</div>
          <div>Temp: {sensors[selected?.parcelId ?? 1].temp}°C</div>
        </div>
      </div>

      <div className="chart">
        <Line data={data} />
      </div>

      <div className="actions">
        <button onClick={() => onSimulate()}>Simulate recommended action</button>
        <button onClick={() => alert("Send SMS to farmer (mock)")}>Send Alert</button>
      </div>
    </div>
  );
}
