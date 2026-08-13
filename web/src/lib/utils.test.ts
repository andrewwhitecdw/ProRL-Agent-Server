import { describe, it, expect } from "vitest";
import { formatMs } from "./utils";

describe("formatMs", () => {
  it("renders em dash for null/undefined/NaN", () => {
    expect(formatMs(null)).toBe("—");
    expect(formatMs(undefined)).toBe("—");
    expect(formatMs(NaN)).toBe("—");
  });

  it("renders sub-second durations as milliseconds", () => {
    expect(formatMs(0)).toBe("0ms");
    expect(formatMs(500)).toBe("500ms");
    expect(formatMs(999)).toBe("999ms");
  });

  it("renders durations under a minute with one decimal place", () => {
    expect(formatMs(1000)).toBe("1.0s");
    expect(formatMs(1500)).toBe("1.5s");
    expect(formatMs(59900)).toBe("59.9s");
  });

  it("renders minute-level durations with a valid seconds remainder", () => {
    expect(formatMs(60000)).toBe("1m 0s");
    expect(formatMs(61000)).toBe("1m 1s");
    expect(formatMs(119900)).toBe("1m 59s");
    expect(formatMs(120000)).toBe("2m 0s");
  });

  it("never renders an invalid 60-second remainder", () => {
    [119900, 119999, 179900, 3599900].forEach((ms) => {
      expect(formatMs(ms)).not.toContain("60s");
    });
  });
});
