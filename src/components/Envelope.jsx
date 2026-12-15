import { useCallback, useEffect, useRef, useState } from "react";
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
  const letterRef = useRef(null);
  const [hasMore, setHasMore] = useState(false);

  /* Show the "scroll for more" hint while part of the letter is hidden */
  const checkForMore = useCallback(() => {
    const letter = letterRef.current;

    if (!letter) {
      return;
    }

    setHasMore(letter.scrollTop + letter.clientHeight < letter.scrollHeight - 4);
  }, []);

  useEffect(() => {
    if (!isOpen || !letterRef.current) {
      return;
    }

    const observer = new ResizeObserver(checkForMore);
    observer.observe(letterRef.current);

    return () => observer.disconnect();
  }, [isOpen, checkForMore]);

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
            <div
              ref={letterRef}
              className="letter"
              onScroll={checkForMore}
            >
              <p>Dear {to},</p>
              <p>{message}</p>
              <p>Sincerely, {from}</p>

              {hasMore && (
                <span className="letter-more-hint">
                  Scroll to read more
                </span>
              )}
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
