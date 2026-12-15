import { decodeData } from "./encode";

const INVALID = { card: null, invalid: true, expired: false };
const EXPIRED = { card: null, invalid: false, expired: true };

const isString = (value) => typeof value === "string";
const isFilledString = (value) => isString(value) && value.trim() !== "";
const isHexColor = (value) => isString(value) && /^#[0-9a-f]{6}$/i.test(value);

/* Fields shared by every card */
function isValidCard(card) {
  return (
    isString(card.to) &&
    isString(card.message) &&
    isString(card.from) &&
    isString(card.passcode) &&
    isHexColor(card.color) &&
    isString(card.sparkle) &&
    typeof card.expiresAt === "number" &&
    Number.isFinite(card.expiresAt)
  );
}

/* Extra fields only a Story Card has */
function isValidStory(card) {
  const validMemories =
    Array.isArray(card.memories) &&
    card.memories.length > 0 &&
    card.memories.every((memory) =>
      memory &&
      isFilledString(memory.description) &&
      isString(memory.date) &&
      isString(memory.location) &&
      (memory.image === null || isString(memory.image))
    );

  const validToBeSaid =
    Array.isArray(card.toBeSaid) &&
    card.toBeSaid.length > 0 &&
    card.toBeSaid.every(isFilledString);

  return (
    validMemories &&
    validToBeSaid &&
    isString(card.theWayYou) &&
    isString(card.makeMeFeel) &&
    isString(card.favoriteThingYouDo) &&
    isString(card.favoritePhysicalThingAboutYou) &&
    isString(card.favoriteThingYouSay) &&
    isString(card.favoriteThingWeDoTogether)
  );
}

/*
 * Read and validate the card in the current URL hash.
 * type is "message" (#/vm/...) or "story" (#/vs/...).
 */
export function getCardFromURL(type) {
  const prefix = type === "story" ? "#/vs/" : "#/vm/";

  try {
    const hash = window.location.hash;

    if (!hash.startsWith(prefix)) {
      return INVALID;
    }

    const encoded = hash.slice(prefix.length);

    if (!encoded) {
      return INVALID;
    }

    const card = decodeData(encoded);

    if (!card || typeof card !== "object" || !isValidCard(card)) {
      return INVALID;
    }

    if (type === "story" && !isValidStory(card)) {
      return INVALID;
    }

    if (Date.now() >= card.expiresAt) {
      return EXPIRED;
    }

    return { card, invalid: false, expired: false };

  } catch (error) {
    console.error("Invalid card data:", error);
    return INVALID;
  }
}
