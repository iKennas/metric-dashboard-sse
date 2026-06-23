# Metrics Dashboard (SSE)

A minimal live dashboard that streams synthetic infrastructure metrics over Server-Sent Events. One long-lived HTTP connection pushes updates to the browser — no polling, no WebSocket handshake.

## Overview

- **SSE streaming** — Express keeps connections open and writes `text/event-stream` frames
- **React consumer** — `EventSource` parses typed metric events in real time
- **Sparkline history** — last 30 CPU samples rendered as a bar chart
- **Graceful reconnect** — connection badge reflects stream health

## Stack

React 19 · Vite · Express · TypeScript · Server-Sent Events

## Project layout

```
client/   # React dashboard (Vite)
server/   # Express SSE producer
```

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The Vite dev server proxies `/events` to the Express backend on port 5050.

### Run separately

```bash
npm run dev -w server   # :5050
npm run dev -w client   # :5173
```

## Tests & CI

```bash
npm test
npm run typecheck
```

GitHub Actions runs Vitest in both workspaces on every push.

## License

MIT
