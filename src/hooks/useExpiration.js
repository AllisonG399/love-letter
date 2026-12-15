import { useEffect, useState } from "react";

/*
 * Counts down to card.expiresAt once a second.
 * Returns the milliseconds left and whether the card has expired.
 */
export function useExpiration(card, initiallyExpired = false) {
  const [timeLeft, setTimeLeft] = useState(() =>
    card ? card.expiresAt - Date.now() : null
  );
  const [expired, setExpired] = useState(initiallyExpired);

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

  return { timeLeft, expired };
}
