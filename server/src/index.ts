import cors from "cors";
import express from "express";
import { formatSseEvent, generateMetric } from "./metrics.js";

const app = express();
app.use(cors());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  let tick = 0;
  res.write(formatSseEvent("connected", { message: "streaming" }));

  const interval = setInterval(() => {
    if (req.closed) {
      clearInterval(interval);
      return;
    }
    tick += 1;
    res.write(formatSseEvent("metric", generateMetric(tick)));
  }, Number(process.env.INTERVAL_MS ?? 1000));

  req.on("close", () => {
    clearInterval(interval);
  });
});

const port = Number(process.env.PORT ?? 5050);
app.listen(port, () => {
  console.log(`metric SSE server on :${port}`);
});
