import { useEffect, useState } from "react";
import { decodeData } from "../utils/encode";
import Sparkles from "../components/animations/Sparkles";
import stampImage from '../assets/icons/stamp.png';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function getCardFromURL() {
  try {
    const hash = window.location.hash;

    // Make sure the URL contains a message card route
    if (!hash.startsWith("#/vm/")) {
      return {
        card: null,
        invalid: true,
        expired: false,
      };
    }

    // Extract encoded card data
    const encoded = hash.replace("#/vm/", "");

    if (!encoded) {
      return {
        card: null,
        invalid: true,
        expired: false,
      };
    }

    // Decode card data
    const decoded = decodeData(encoded);

    // Make sure decoded data is valid
    if (!decoded || typeof decoded !== "object") {
      return {
        card: null,
        invalid: true,
        expired: false,
      };
    }

    // Validate required card fields
    if (
      typeof decoded.to !== "string" ||
      typeof decoded.message !== "string" ||
      typeof decoded.from !== "string" ||
      typeof decoded.passcode !== "string" ||
      typeof decoded.color !== "string" ||
      typeof decoded.sparkle !== "string"
    ) {
      return {
        card: null,
        invalid: true,
        expired: false,
      };
    }

    // Validate expiration
    if (
      typeof decoded.expiresAt !== "number" ||
      !Number.isFinite(decoded.expiresAt)
    ) {
      return {
        card: null,
        invalid: true,
        expired: false,
      };
    }

    // Check expiration
    if (Date.now() >= decoded.expiresAt) {
      return {
        card: null,
        invalid: false,
        expired: true,
      };
    }

    return {
      card: decoded,
      invalid: false,
      expired: false,
    };

  } catch (error) {
    console.error("Invalid card data:", error);

    return {
      card: null,
      invalid: true,
      expired: false,
    };
  }
}

export default function ViewMessage() {
  // Decode the card once, not on every render
  const [initialCard] = useState(getCardFromURL);
  const { card, invalid } = initialCard;

  const [isOpen, setIsOpen] = useState(false);
  const [expired, setExpired] = useState(initialCard.expired);

  // Password
  const [enteredPasscode, setEnteredPasscode] = useState(""); // Entered password
  const [showPasscode, setShowPasscode] = useState(false);    // Toggling passcode field visibility
  const [passcodeError, setPasscodeError] = useState("");     // Wrong password alert
  const [unlocked, setUnlocked] = useState(false);            // Toggling unlocking card

  const [timeLeft, setTimeLeft] = useState(() =>
    card ? card.expiresAt - Date.now() : null
  );
  const [expirationAnnouncement] = useState(() =>
    card ? `This Love Letter expires in ${formatTime(card.expiresAt - Date.now())}.` : ""
  );

  const [showReveal, setShowReveal] = useState(false);

    useEffect(() => {
        if (!card) {
            return;
        }

        const interval = setInterval(() => {
            const remaining = card.expiresAt - Date.now();

            if (remaining <= 0) {
            clearInterval(interval);
            setTimeLeft(0);
            setExpired(true);
            } else {
            setTimeLeft(remaining);
            }
        }, 1000);

        return () => clearInterval(interval);

    }, [card]);

  const handleUnlock = () => {
    if (enteredPasscode === card.passcode) {
      setPasscodeError("");
      setUnlocked(true);

      // Start reveal sequence
      setShowReveal(true);

      setTimeout(() => {
        setShowReveal(false);
      }, 6000);

      return;
    }

    setPasscodeError("Incorrect passcode. Please try again.");
  };

  // -------------------------
  // Invalid URL
  // -------------------------
  if (invalid) {
    return (
      <main className="view-message invalid-url">
        <h1>
          Invalid Love Letter Link <span aria-hidden="true">💔</span>
        </h1>
        <p>
          This link appears to be corrupted, incomplete, or no longer valid.
          Please check that you have the complete link and try again.
        </p>
      </main>
    );
  }

  // -------------------------
  // Expired Message
  // -------------------------
  if (expired) {
    return (
      <main className="view-message invalid-url">
        <h1>
          This Love Letter Has Expired <span aria-hidden="true">💔</span>
        </h1>
        <p>The message is no longer available because its expiration time has passed.</p>
      </main>
    );
  }

  // -------------------------
  // Passcode Gate
  // -------------------------
  if (card && card.passcode && !unlocked) {

    return (
      <main className="view-message">

        <section className="hero view-hero passcode-hero">

          <h1 className="hero-title">
            This Card Is Locked <span aria-hidden="true">🔒</span>
          </h1>

          <p className="hero-subtitle">
            Enter the passcode to reveal your Love Letter
          </p>
        </section>

        
        <form
          className="passcode-container"
          onSubmit={(event) => {
            event.preventDefault();
            handleUnlock();
          }}
        >
          

          <div className="passcode-input-wrapper">

            <label htmlFor="card-passcode" className="sr-only">
              Passcode
            </label>

            <input
              id="card-passcode"
              type={showPasscode ? "text" : "password"}
              placeholder="Enter passcode"
              value={enteredPasscode}
              onChange={(e) => {
                setEnteredPasscode(e.target.value);
                setPasscodeError("");
              }}
              aria-invalid={!!passcodeError}
              aria-describedby={passcodeError ? "passcode-error" : undefined}
              autoComplete="off"
            />

            <button
                type="button"
                className="passcode-toggle"
                onClick={() => setShowPasscode((previous) => !previous)}
                aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
              >
                <FontAwesomeIcon
                  icon={showPasscode ? faEyeSlash : faEye}
                  aria-hidden="true"
                />
              </button>
          </div>

          {passcodeError && (
            <p
              id="passcode-error"
              className="form-error"
              role="alert"
            >
              {passcodeError}
            </p>
          )}

          <button
            type="submit"
            className="generate-button"
          >
            Unlock
          </button>
        </form>
      </main>
    );
  }

  // -------------------------
  // Main Card View
  // -------------------------
  return (

    <main className="view-message">

      {/* Hero */}
      <section className="hero view-hero">

        {/* Expiration Timer */}
        {card && timeLeft && (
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
              {expirationAnnouncement}
            </p>
          </>
        )}

        {/* Header */}
        <h1 className="hero-title">
          Your Love Letter Message
        </h1>

        <p className="hero-subtitle">
          Below is the Love Letter written for you. Click the envelope to
          open and read the message!
        </p>

        <div 
          className="divider-heart"
          aria-hidden="true"
        >
          <div className="divider" />
          <span className="heart">♥</span>
          <div className="divider" />
        </div>
      </section>

      {/* Reveal Overlay */}
      {showReveal && card && (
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
                backgroundColor: card.color,
                color: getContrastTextColor(card.color)
              }}
            >

              {/* From */}
              <p className="envelope-back-from">
                <strong>From:</strong> {card.from}
              </p>

              {/* Stamp */}
              <div
                className="envelope-back-stamp"
                style={{ backgroundImage: `url(${stampImage})` }}
                aria-hidden="true"
              />

              <p className="envelope-back-to">
                <strong>To:</strong> {card.to}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Envelope */}
      {card && (
        <section className="message-display">
          <button
            type="button"
            className="envelope-wrapper"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close Love Letter" : "Open Love Letter"}
            aria-controls="love-letter-content"
          >

            <div 
              className={`envelope ${isOpen ? "open" : ""}`}
            >

              {/* Envelope Front Flap */}
              <div
                className="envelope-flap"
                style={{ backgroundColor: lightenColor(card.color, 5) }}
                aria-hidden="true"
              />

              {/* Envelope Back Flap -> open */}
              <div
                className="envelope-flap-back"
                style={{ backgroundColor: darkenColor(card.color, 5) }}
                aria-hidden="true"
              />

              {/* Envelope Body */}
              <div
                className="envelope-body"
                style={{ backgroundColor: card.color }}
                aria-hidden="true"
              />

              {/* Sparkles */}
              {isOpen && card.sparkle && (
                <Sparkles type={card.sparkle} />
              )}

              {/* Letter Content */}
              {isOpen && (
                <div 
                  id="love-letter-content"
                  className="letter"
                >
                  <p>Dear {card.to},</p>
                  <p>{card.message}</p>
                  <p>Sincerely, {card.from}</p>
                </div>
              )}
            </div>
          </button>
        </section>
      )}

      {/* Send a love letter back button */}
      <div className="send-back-container">
        <button 
          type="button"
          className="send-back-btn"
          onClick={() => window.location.hash = '#/'}
        >
          Send a Love Letter Back!
        </button>
      </div>
    </main>
  );
}


// ------------------------------------
// Color Helpers (same as Create page)
// ------------------------------------

function lightenColor(hex, percent) {
  const num = parseInt(hex.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);

  const R = (num >> 16) + amt;
  const G = ((num >> 8) & 0x00ff) + amt;
  const B = (num & 0x0000ff) + amt;

  return (
    "#" +
    (
      0x1000000 +
      (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 1 ? 0 : B) : 255)
    )
    .toString(16)
    .slice(1)
  );
}

function darkenColor(hex, percent) {
  const num = parseInt(hex.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);

  const R = (num >> 16) - amt;
  const G = ((num >> 8) & 0x00ff) - amt;
  const B = (num & 0x0000ff) - amt;

  return (
    "#" +
    (
      0x1000000 +
      (R < 255 ? (R < 0 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 0 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 0 ? 0 : B) : 255)
    )
    .toString(16)
    .slice(1)
  );
}

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);

  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }

  return `${minutes}m ${seconds}s`;
}

function getContrastTextColor(hex) {
  const cleaned = hex.replace("#", "");

  const r = parseInt(cleaned.substring(0, 2), 16);
  const g = parseInt(cleaned.substring(2, 4), 16);
  const b = parseInt(cleaned.substring(4, 6), 16);

  // Perceived brightness formula
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  return brightness > 155
    ? "var(--text-primary)"   // dark text
    : "var(--white-linen)";   // light text
};