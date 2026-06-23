import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { parseMetricEvent, type MetricPoint } from "./metrics";
import "./styles.css";

function App() {
  const [connected, setConnected] = useState(false);
  const [latest, setLatest] = useState<MetricPoint | null>(null);
  const [history, setHistory] = useState<MetricPoint[]>([]);

  useEffect(() => {
    const source = new EventSource("/events");
    source.addEventListener("connected", () => setConnected(true));
    source.addEventListener("metric", (e) => {
      const point = parseMetricEvent(e.data);
      if (!point) return;
      setLatest(point);
      setHistory((prev) => [...prev.slice(-29), point]);
    });
    source.onerror = () => setConnected(false);
    return () => source.close();
  }, []);

  return (
    <main className="dashboard">
      <header>
        <h1>Metrics Dashboard</h1>
        <span className={connected ? "badge live" : "badge"}>
          {connected ? "● streaming" : "○ disconnected"}
        </span>
      </header>

      {latest ? (
        <section className="cards">
          <Card label="CPU %" value={latest.cpu} />
          <Card label="Memory %" value={latest.memory} />
          <Card label="Req/s" value={latest.requestsPerSec} />
        </section>
      ) : (
        <p className="muted">Waiting for first metric…</p>
      )}

      <section className="chart">
        <h2>CPU history (last 30 samples)</h2>
        <div className="bars">
          {history.map((p, i) => (
            <div key={i} className="bar" style={{ height: `${p.cpu}%` }} title={`${p.cpu}%`} />
          ))}
        </div>
      </section>
    </main>
  );
}

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div className="card">
      <div className="card-label">{label}</div>
      <div className="card-value">{value}</div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
