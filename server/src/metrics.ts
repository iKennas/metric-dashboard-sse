export type MetricPoint = {
  timestamp: number;
  cpu: number;
  memory: number;
  requestsPerSec: number;
};

export function generateMetric(seed: number): MetricPoint {
  const wave = Math.sin(seed / 10);
  return {
    timestamp: Date.now(),
    cpu: Math.round(35 + wave * 20 + Math.random() * 5),
    memory: Math.round(55 + wave * 10 + Math.random() * 3),
    requestsPerSec: Math.round(120 + wave * 40 + Math.random() * 10),
  };
}

export function formatSseEvent(event: string, data: unknown): string {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}
