import { useState } from "react";

export function FullScreenHearts() {
  // generate hearts only once on mount
  const [hearts] = useState(() =>
    Array.from({ length: 80 }).map(() => ({
      size: Math.random() * 30 + 16,
      delay: Math.random() * 5,
      x: Math.random() * 100
    }))
  );

  return (
    <div className="intro-floating-hearts" aria-hidden="true">
      {hearts.map((heart, i) => (
        <span
          key={i}
          className="intro-heart"
          style={{
            fontSize: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            left: `${heart.x}%`
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}