import Sparkles from "./animations/Sparkles";
import { lightenColor, darkenColor } from "../utils/color";

/*
 * Clickable envelope that opens to show the letter.
 * The letter inside the button is visual only; screen readers get the
 * copy below the button, since button content can't be read as text.
 */
export default function Envelope({
  to,
  from,
  message,
  color,
  sparkle,
  isOpen,
  onToggle,
  className = "",
}) {
  return (
    <section className="message-display">

      <button
        type="button"
        className={`envelope-wrapper ${className}`.trim()}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="love-letter-content"
      >
        <span className="sr-only">
          {isOpen ? "Close Love Letter" : "Open Love Letter"}
        </span>

        <div
          className={`envelope ${isOpen ? "open" : ""}`}
          aria-hidden="true"
        >

          {/* Envelope Front Flap */}
          <div
            className="envelope-flap"
            style={{ backgroundColor: lightenColor(color, 5) }}
          />

          {/* Envelope Back Flap -> open */}
          <div
            className="envelope-flap-back"
            style={{ backgroundColor: darkenColor(color, 5) }}
          />

          {/* Envelope Body */}
          <div
            className="envelope-body"
            style={{ backgroundColor: color }}
          />

          {/* Sparkles */}
          {isOpen && sparkle && (
            <Sparkles type={sparkle} />
          )}

          {/* Letter Content */}
          {isOpen && (
            <div className="letter">
              <p>Dear {to},</p>
              <p>{message}</p>
              <p>Sincerely, {from}</p>
            </div>
          )}
        </div>
      </button>

      {/* Letter for screen readers */}
      <div
        id="love-letter-content"
        className="sr-only"
        aria-live="polite"
      >
        {isOpen && (
          <>
            <p>Dear {to},</p>
            <p>{message}</p>
            <p>Sincerely, {from}</p>
          </>
        )}
      </div>
    </section>
  );
}
