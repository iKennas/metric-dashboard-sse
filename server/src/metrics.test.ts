import { describe, expect, it } from "vitest";
import { formatSseEvent, generateMetric } from "./metrics.js";

describe("generateMetric", () => {
  it("returns bounded cpu values", () => {
    const m = generateMetric(1);
    expect(m.cpu).toBeGreaterThan(0);
    expect(m.memory).toBeGreaterThan(0);
    expect(m.requestsPerSec).toBeGreaterThan(0);
  });
});

describe("formatSseEvent", () => {
  it("formats SSE frames", () => {
    const frame = formatSseEvent("metric", { ok: true });
    expect(frame).toContain("event: metric");
    expect(frame).toContain('"ok":true');
  });
});
