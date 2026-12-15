import { useState } from "react";
import { formatTime } from "../utils/formatTime";

/* Live countdown pill, plus a one-time screen reader announcement */
export default function ExpirationBanner({ timeLeft }) {

  // Only announce the starting time, not every tick
  const [announcement] = useState(() =>
    `This Love Letter expires in ${formatTime(timeLeft)}.`
  );

  if (!timeLeft) {
    return null;
  }

  return (
    <>
      <div
        className="expiration-banner"
        aria-hidden="true"
      >
        <span style={{ fontStyle: "normal" }}>💌</span> This message expires in {formatTime(timeLeft)}
      </div>

      {/* Screen reader announcement */}
      <p
        className="sr-only"
        role="status"
      >
        {announcement}
      </p>
    </>
  );
}
