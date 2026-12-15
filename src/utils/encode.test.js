import { describe, expect, it } from "vitest";
import { encodeData, decodeData } from "./encode";

describe("encodeData / decodeData", () => {
  it("round trips a card", () => {
    const card = {
      to: "Sam",
      from: "Alex",
      message: "Happy Valentine's Day!",
      expiresAt: 1771027200000,
    };

    expect(decodeData(encodeData(card))).toEqual(card);
  });

  it("keeps emoji and accented characters", () => {
    const card = { message: "Je t'aime, mon cœur 💌🌹" };

    expect(decodeData(encodeData(card))).toEqual(card);
  });

  it("only uses URL-safe characters", () => {
    const encoded = encodeData({ message: "?&/#+= ".repeat(50) });

    expect(encoded).toMatch(/^[A-Za-z0-9_-]+$/);
  });

  it("throws on data that isn't a card", () => {
    expect(() => decodeData("not-valid-data")).toThrow();
  });
});
