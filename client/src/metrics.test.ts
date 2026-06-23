import { describe, expect, it } from "vitest";
import { parseMetricEvent } from "./metrics";

describe("parseMetricEvent", () => {
  it("parses valid JSON", () => {
    const m = parseMetricEvent('{"timestamp":1,"cpu":40,"memory":60,"requestsPerSec":100}');
    expect(m?.cpu).toBe(40);
  });

  it("returns null on bad input", () => {
    expect(parseMetricEvent("not-json")).toBeNull();
  });
});
