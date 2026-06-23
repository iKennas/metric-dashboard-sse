export type MetricPoint = {
  timestamp: number;
  cpu: number;
  memory: number;
  requestsPerSec: number;
};

export function parseMetricEvent(data: string): MetricPoint | null {
  try {
    return JSON.parse(data) as MetricPoint;
  } catch {
    return null;
  }
}
