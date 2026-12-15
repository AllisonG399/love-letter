import { useCallback, useState } from "react";

import { getCardFromURL } from "../utils/getCardFromURL";
import { useExpiration } from "../hooks/useExpiration";

import PasscodeGate from "../components/PasscodeGate";
import RevealOverlay from "../components/RevealOverlay";
import ExpirationBanner from "../components/ExpirationBanner";
import InvalidCard from "../components/InvalidCard";
import StoryPlayer from "../components/StoryPlayer";

export default function ViewStory() {
	// Decode the card once, not on every render
	const [initialCard] = useState(() => getCardFromURL("story"));
	const { card, invalid } = initialCard;

	const { timeLeft, expired } = useExpiration(card, initialCard.expired);

	const [unlocked, setUnlocked] = useState(false);
	const [showReveal, setShowReveal] = useState(false);

	const hideReveal = useCallback(() => setShowReveal(false), []);

	/* Unlock and start the reveal sequence */
	const handleUnlock = () => {
		setUnlocked(true);
		setShowReveal(true);
	};

	/* Invalid URL / Expired */
	if (invalid || expired) {
		return <InvalidCard expired={expired} />;
	}

  	/* Passcode Gate */
  	if (card.passcode && !unlocked) {
		return (
			<PasscodeGate
				passcode={card.passcode}
				onUnlock={handleUnlock}
				buttonClassName="unlock-card-button"
			/>
		);
  	}

  	return (

		<div className="page view-message">

			{/* Hero */}
			<section className="hero view-hero view-story-hero">

				{/* Expiration Timer */}
				<ExpirationBanner timeLeft={timeLeft} />

				{/* Header */}
				<h1 className="hero-title">
					Your Love Letter Message
				</h1>

				{/* Subheader */}
				<p className="hero-subtitle">
					Below is the Love Letter Story Card written for you. Click the Begin button to
					start viewing your message!
				</p>

				{/* Divider */}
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

			{/* Story */}
			<StoryPlayer card={card} />

			{/* Send a Card Back Button */}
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
