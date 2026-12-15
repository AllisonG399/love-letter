import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTimers } from "../hooks/useTimers";
import Sparkles from "../components/animations/Sparkles";
import { lightenColor, darkenColor } from "../utils/color";

export default function ToBeSaidScene({
    toBeSaid=[""],
    color="#ff6b81",
    sparkle = "hearts",
    onComplete
}) {

    const [isOpened, setIsOpened] = useState(false);
    const [currentNote, setCurrentNote] = useState(0);
    const [visibleNotes, setVisibleNotes] = useState([]);
    const [isComplete, setIsComplete] = useState(false);
    const later = useTimers();

     /* Opens envelope for select duration
        adds to be said note to top of stack
        hides envelope when no more notes are left */
    const handleEnvelopeClick = () => {

        if (isOpened) {
            return;
        }

        if (currentNote >= toBeSaid.length) {
            return;
        }

        const nextNote = toBeSaid[currentNote];

        // Add the new note to the stack
        setVisibleNotes((previous) => [
            ...previous,
            nextNote,
        ]);

        setCurrentNote((previous) => previous + 1);

        // Last note revealed
        if (currentNote + 1 === toBeSaid.length) {
            setIsComplete(true);
            onComplete?.(true);
        }

        // Open envelope
        setIsOpened(true);

        // Automatically close envelope
        later(() => {
            setIsOpened(false);
        }, 1000);
    };

    return (

        <motion.div
            className="said-scene"
            role="region"
            aria-labelledby="said-heading"
            initial={{
                opacity: 0,
            }}
            animate={{
                opacity: 1,
            }}
            transition={{
                duration: 0.6,
            }}
        >

            {/* Header */}
            <h2 
                className="said-header"
                id="said-heading"
            >
                Things I Don't Say Enough
            </h2>
            
            {/* Sticky Note Stack */}
            <div 
                className="said-note-stack"
                aria-live="polite"
                aria-atomic="true"
            >

                {visibleNotes.map((note, index) => {

                    const position = visibleNotes.length - 1 - index;

                    return (

                        <motion.div
                            key={`said-note-${index}`}
                            className="said-note"
                            role={position === 0 ? "group" : undefined}
                            aria-label={position === 0 ? "New message" : undefined }
                            style={{
                                backgroundColor: lightenColor(color, 75)
                            }}
                            initial={{
                                opacity: 0,
                                y: 100,
                                scale: 0.85,
                            }}
                            animate={{
                                opacity: 1,
                                x: position === 0
                                    ? 0
                                    : position % 2 === 0
                                        ? -10
                                        : 10,
                                y: position * 2,
                                scale: 1,
                                rotate: position === 0
                                    ? 0
                                    : position % 2 === 0
                                        ? -1.5
                                        : 1.5,
                            }}
                            transition={{
                                duration: 0.7,
                                ease: "easeOut",
                            }}
                        >

                            {/* Darker colored top header */}
                            <div 
                                className="said-note-header"
                                style={{
                                    backgroundColor: lightenColor(color, 70)
                                }}
                                aria-hidden="true"
                            />

                            {/* note content */}
                            <p>
                                {note}
                            </p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Sparkles */}
            <div 
                className="said-sparkles-container"
                aria-hidden="true"
            >
                {isComplete && (
                    <Sparkles type={sparkle} />
                )}
            </div>

            {/* Envelope */}
            <AnimatePresence>

                {!isComplete && (

                    <motion.div
                        className="said-envelope-cont"
                        initial={{
                            opacity: 1
                        }}
                        exit={{
                            opacity: 0,
                        }}
                        transition={{
                            duration: 1.2,
                            delay: 1,
                            ease: "easeOut",
                        }}
                    >

                        <button
                            type="button"
                            className="button-wrapper-envelope"
                            onClick={handleEnvelopeClick}
                            aria-label={
                                isOpened
                                    ? "Envelope opening"
                                    : currentNote < toBeSaid.length
                                        ? "Open envelope to reveal the next note"
                                        : "All notes revealed"
                            }
                        >

                            <div className={`said-envelope-wrapper ${isOpened ? "open" : ""}`}>

                                {/* Envelope Front Flap */}
                                <div
                                    className="front-flap-envelope"
                                    style={{
                                        backgroundColor: lightenColor(color, 5)
                                    }}
                                    aria-hidden="true"
                                />

                                {/* Envelope Back Flap */}
                                <div
                                    className="back-flap-envelope"
                                    style={{
                                        backgroundColor: darkenColor(color, 5)
                                    }}
                                    aria-hidden="true"
                                />

                                {/* Envelope Body */}
                                <div
                                    className="body-envelope"
                                    style={{
                                        backgroundColor: color
                                    }}
                                    aria-hidden="true"
                                />
                            </div>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
