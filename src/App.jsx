import React, { useState } from "react";
import SceneCanvas from "./components/SceneCanvas";
import SidePanel from "./components/SidePanel";
import mockData from "./mock/mockData.json";

export default function App() {
  const [selected, setSelected] = useState(null);
  const [timeIndex, setTimeIndex] = useState(0);

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="brand">FieldSense — Prototype</div>
        <div className="controls">
          <button onClick={() => alert("Export GeoTIFF (mock)")}>Export GeoTIFF</button>
        </div>
      </header>

      <div className="content">
        <div className="scene-area">
          <SceneCanvas
            heatmapUrls={mockData.heatmaps}
            timeIndex={timeIndex}
            onPick={(p) => setSelected(p)}
          />
        </div>

        <aside className="panel-area">
          <SidePanel
            selected={selected}
            timeIndex={timeIndex}
            setTimeIndex={setTimeIndex}
            ndviSeries={mockData.ndviSeries}
            sensors={mockData.sensors}
            onSimulate={() => alert("Simulate action (mock)")}
          />
        </aside>
      </div>

      <footer className="footer">
        <div>Demo built with React + r3f — mocked data for demonstration</div>
      </footer>
    </div>
  );
}
