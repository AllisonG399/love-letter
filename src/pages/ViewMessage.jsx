import { useCallback, useState } from "react";
import { getCardFromURL } from "../utils/getCardFromURL";
import { useExpiration } from "../hooks/useExpiration";
import PasscodeGate from "../components/PasscodeGate";
import RevealOverlay from "../components/RevealOverlay";
import ExpirationBanner from "../components/ExpirationBanner";
import Envelope from "../components/Envelope";
import InvalidCard from "../components/InvalidCard";

export default function ViewMessage() {
  // Decode the card once, not on every render
  const [initialCard] = useState(() => getCardFromURL("message"));
  const { card, invalid } = initialCard;

  const { timeLeft, expired } = useExpiration(card, initialCard.expired);

  const [unlocked, setUnlocked] = useState(false);
  const [showReveal, setShowReveal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const hideReveal = useCallback(() => setShowReveal(false), []);

  const handleUnlock = () => {
    setUnlocked(true);

    // Start reveal sequence
    setShowReveal(true);
  };

  // -------------------------
  // Invalid URL / Expired
  // -------------------------
  if (invalid || expired) {
    return <InvalidCard expired={expired} />;
  }

  // -------------------------
  // Passcode Gate
  // -------------------------
  if (card.passcode && !unlocked) {
    return (
      <PasscodeGate
        passcode={card.passcode}
        onUnlock={handleUnlock}
      />
    );
  }

  // -------------------------
  // Main Card View
  // -------------------------
  return (

    <div className="page view-message">

      {/* Hero */}
      <section className="hero view-hero">

        {/* Expiration Timer */}
        <ExpirationBanner timeLeft={timeLeft} />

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
      {showReveal && (
        <RevealOverlay
          to={card.to}
          from={card.from}
          color={card.color}
          onDone={hideReveal}
        />
      )}

      {/* Envelope */}
      <Envelope
        to={card.to}
        from={card.from}
        message={card.message}
        color={card.color}
        sparkle={card.sparkle}
        isOpen={isOpen}
        onToggle={() => setIsOpen((previous) => !previous)}
      />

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
    </div>
  );
}
