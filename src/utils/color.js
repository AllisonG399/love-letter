/* Clamp a color channel to 0-255 */
function clamp(value) {
  return Math.min(255, Math.max(0, value));
}

/* Shift every channel of a hex color by amt (-255 to 255) */
function shiftColor(hex, amt) {
  const num = parseInt(hex.replace("#", ""), 16);

  const R = clamp((num >> 16) + amt);
  const G = clamp(((num >> 8) & 0x00ff) + amt);
  const B = clamp((num & 0x0000ff) + amt);

  return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

export function lightenColor(hex, percent) {
  return shiftColor(hex, Math.round(2.55 * percent));
}

export function darkenColor(hex, percent) {
  return shiftColor(hex, -Math.round(2.55 * percent));
}

/* Pick dark or light text based on the background's perceived brightness */
export function getContrastTextColor(hex) {
  const cleaned = hex.replace("#", "");

  const r = parseInt(cleaned.substring(0, 2), 16);
  const g = parseInt(cleaned.substring(2, 4), 16);
  const b = parseInt(cleaned.substring(4, 6), 16);

  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  return brightness > 155
    ? "var(--text-primary)"   // dark text
    : "var(--white-linen)";   // light text
}
