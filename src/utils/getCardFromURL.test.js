import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { encodeData } from "./encode";
import { getCardFromURL } from "./getCardFromURL";

const message = {
  to: "Sam",
  from: "Alex",
  message: "Happy Valentine's Day!",
  passcode: "1234",
  color: "#F8C8DC",
  sparkle: "hearts",
  expiresAt: Date.now() + 24 * 60 * 60 * 1000,
};

const story = {
  ...message,
  memories: [
    { description: "Our first coffee", date: "2025-02-14", location: "Main St", image: null },
  ],
  theWayYou: "laugh",
  makeMeFeel: "at home",
  favoriteThingYouDo: "a",
  favoritePhysicalThingAboutYou: "b",
  favoriteThingYouSay: "c",
  favoriteThingWeDoTogether: "d",
  toBeSaid: ["Thank you"],
};

function openLink(hash) {
  vi.stubGlobal("window", { location: { hash } });
}

describe("getCardFromURL", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reads a valid message link", () => {
    openLink("#/vm/" + encodeData(message));

    expect(getCardFromURL("message")).toEqual({
      card: message,
      invalid: false,
      expired: false,
    });
  });

  it("reads a valid story link", () => {
    openLink("#/vs/" + encodeData(story));

    expect(getCardFromURL("story").card).toEqual(story);
  });

  it("marks expired cards as expired, not invalid", () => {
    openLink("#/vm/" + encodeData({ ...message, expiresAt: Date.now() - 1000 }));

    expect(getCardFromURL("message")).toEqual({
      card: null,
      invalid: false,
      expired: true,
    });
  });

  it.each([
    ["the wrong route", () => "#/vs/" + encodeData(message), "message"],
    ["no card data", () => "#/vm/", "message"],
    ["corrupted data", () => "#/vm/abc$$", "message"],
    ["a missing field", () => "#/vm/" + encodeData({ ...message, to: undefined }), "message"],
    ["a non-hex color", () => "#/vm/" + encodeData({ ...message, color: "red" }), "message"],
    ["a non-number expiration", () => "#/vm/" + encodeData({ ...message, expiresAt: "soon" }), "message"],
    ["a story with no memories", () => "#/vs/" + encodeData({ ...story, memories: [] }), "story"],
    ["a story with an empty note", () => "#/vs/" + encodeData({ ...story, toBeSaid: [" "] }), "story"],
    ["a message link opened as a story", () => "#/vs/" + encodeData(message), "story"],
  ])("rejects %s", (_, buildHash, type) => {
    openLink(buildHash());

    expect(getCardFromURL(type)).toEqual({
      card: null,
      invalid: true,
      expired: false,
    });
  });
});
