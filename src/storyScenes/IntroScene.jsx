import { useState } from "react";
import { motion } from "framer-motion";
import Envelope from "../components/Envelope";

export default function Intro({
  	to = "My Love",
  	from = "Someone Who Adores You",
  	message = "This is where your love letter will appear.",
  	sparkle = "hearts",
  	color = "#ff6b81",
  	onComplete,
}) {

  	const [isOpen, setIsOpen] = useState(false);

  	const handleEnvelopeClick = () => {
    	const newIsOpen = !isOpen;

    	setIsOpen(newIsOpen);
    	onComplete?.(newIsOpen);
  	};

  	return (
    	<motion.div
			className="intro-scene"
			initial={{
				opacity: 0,
				y: 15,
			}}
			animate={{
				opacity: 1,
				y: 0,
			}}
			transition={{
				duration: 0.6,
				ease: "easeOut",
			}}
    	>

			{/* Envelope */}
			<Envelope
				to={to}
				from={from}
				message={message}
				color={color}
				sparkle={sparkle}
				isOpen={isOpen}
				onToggle={handleEnvelopeClick}
				className="no-hover"
			/>
    </motion.div>
  );
}
