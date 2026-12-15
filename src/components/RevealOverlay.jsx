import { useEffect } from "react";
import { getContrastTextColor } from "../utils/color";
import stampImage from "../assets/icons/stamp.png";

/* How long the overlay stays up (matches the fadeOut animation in envelope.css) */
const REVEAL_DURATION = 6000;

/* "You have a Love Letter!" envelope back shown right after unlocking */
export default function RevealOverlay({
  to,
  from,
  color,
  onDone,
}) {

  useEffect(() => {
    const timer = setTimeout(onDone, REVEAL_DURATION);

    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="reveal-overlay">
      <div className="reveal-content">

        {/* Announcement */}
        <div className="reveal-message">
          <p role="status">
            You have a Love Letter!
          </p>
        </div>

        <div
          className="envelope-back"
          style={{
            backgroundColor: color,
            color: getContrastTextColor(color)
          }}
        >

          {/* From */}
          <p className="envelope-back-from">
            <strong>From:</strong> {from}
          </p>

          {/* Stamp */}
          <div
            className="envelope-back-stamp"
            style={{ backgroundImage: `url(${stampImage})` }}
            aria-hidden="true"
          />

          {/* To */}
          <p className="envelope-back-to">
            <strong>To:</strong> {to}
          </p>
        </div>
      </div>
    </div>
  );
}
