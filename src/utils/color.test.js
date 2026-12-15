import { describe, expect, it } from "vitest";
import { lightenColor, darkenColor, getContrastTextColor } from "./color";

describe("lightenColor / darkenColor", () => {
  it("shifts each channel by the percentage", () => {
    expect(lightenColor("#808080", 10)).toBe("#9a9a9a");
    expect(darkenColor("#808080", 10)).toBe("#666666");
  });

  it("stays within 00-ff", () => {
    expect(lightenColor("#f0f0f0", 50)).toBe("#ffffff");
    expect(darkenColor("#101010", 50)).toBe("#000000");
  });
});

describe("getContrastTextColor", () => {
  it("uses dark text on light backgrounds", () => {
    expect(getContrastTextColor("#F8C8DC")).toBe("var(--text-primary)");
  });

  it("uses light text on dark backgrounds", () => {
    expect(getContrastTextColor("#5a1a2a")).toBe("var(--white-linen)");
  });
});
