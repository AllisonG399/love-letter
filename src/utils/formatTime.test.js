import { describe, expect, it } from "vitest";
import { formatTime } from "./formatTime";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

describe("formatTime", () => {
  it("shows minutes and seconds under an hour", () => {
    expect(formatTime(5 * MINUTE + 7 * SECOND)).toBe("5m 7s");
  });

  it("adds hours", () => {
    expect(formatTime(2 * HOUR + 30 * SECOND)).toBe("2h 0m 30s");
  });

  it("adds days", () => {
    expect(formatTime(3 * DAY + 4 * HOUR + 5 * MINUTE + 6 * SECOND)).toBe("3d 4h 5m 6s");
  });

  it("rounds down partial seconds", () => {
    expect(formatTime(1999)).toBe("0m 1s");
  });
});
