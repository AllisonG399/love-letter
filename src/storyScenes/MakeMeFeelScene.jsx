import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/* Stage that follows each typing stage */
const nextStage = {
    0: 1,
    2: 3,
    3: 4,
    5: 6,
};

export default function MakeMeFeelScene({
    theWayYou = "",
    makeMeFeel = "",
    color = "#ff6b81",
    onComplete,
}) {

    const [stage, setStage] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isTyping, setIsTyping] = useState(true);

    // With reduced motion, show each line at once instead of typing it
    const reduceMotion = useReducedMotion();

    /* Typewriter */
    useEffect(() => {

        let textToType = "";

        switch (stage) {

            case 0:
                textToType = "The Way You...";
                break;

            case 2:
                textToType = theWayYou;
                break;

            case 3:
                textToType = "Makes Me Feel...";
                break;

            case 5:
                textToType = makeMeFeel;
                break;

            default:
                return;
        }

        /* Start typewriter */
        let index = 0;
        let interval;

        /* Delay before typing starts */
        const delay = setTimeout(() => {

            interval = setInterval(() => {

                index = reduceMotion ? textToType.length : index + 1;

                setDisplayText(
                    textToType.slice(0, index)
                );

                if (index >= textToType.length) {

                    clearInterval(interval);

                    if (stage === 2) {
                        /* "Makes Me Feel..." starts typing right away */
                        setDisplayText("");
                    } else {
                        setIsTyping(false);
                    }

                    setStage(nextStage[stage]);
                }
            }, 60);

        }, reduceMotion ? 0 : 800);

        return () => {
            clearTimeout(delay);
            clearInterval(interval);
        };

    }, [
        stage,
        theWayYou,
        makeMeFeel,
        reduceMotion,
    ]);


    /* Reveal Button */
    const handleReveal = () => {

        /* First cover (stage 1) or second cover (stage 4) */
        if (stage === 1 || stage === 4) {
            setDisplayText("");
            setIsTyping(true);
            setStage(stage + 1);
        }
    };


    /* Scene Complete */
    useEffect(() => {

        if (stage === 6) {
            onComplete?.(true);
        }
    }, [
        stage,
        onComplete,
    ]);


    /* Render */
    return (

        <motion.div
            className="make-me-feel-scene"
            role="region"
            aria-label="The way you make me feel"
            style={{
                "--feel-scene-color": color,
            }}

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

            {/* The way you */}
            <div className="typing-cont">

                {/* Title / Typewriter */}
                <p className="makes-me-feel-title">

                    {stage <= 1
                        ? displayText
                        : "The Way You..."
                    }

                    {stage === 0 && isTyping && (
                        <span
                            className="typing-cursor"
                            aria-hidden="true"
                        >
                            |
                        </span>
                    )}
                </p>

                {/* First Hidden Response */}
                <div 
                    className="hidden-cont"
                    aria-live="polite"
                    aria-atomic="true"
                >

                    {/* Actual response */}
                    <p className="makes-me-feel-text">

                        {stage === 2
                            ? displayText
                            : stage > 2
                                ? theWayYou
                                : ""
                        }

                        {stage === 2 && isTyping && (
                            <span
                                className="typing-cursor"
                                aria-hidden="true"
                            >
                                |
                            </span>
                        )}
                    </p>

                    {/* First Cover */}
                    <AnimatePresence>

                        {stage === 1 && (

                            <motion.button
                                type="button"
                                className="overlay-button"

                                initial={{
                                    y: 0,
                                    opacity: 1,
                                }}

                                exit={{
                                    y: "-100%",
                                    opacity: 0,
                                }}

                                transition={{
                                    duration: 0.6,
                                    ease: "easeInOut",
                                }}

                                onClick={handleReveal}
                            >

                                <span aria-hidden="true">✦</span>

                                {" "}Click to Reveal{" "}

                                <span aria-hidden="true">✦</span>
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Makes me feel */}
            {stage >= 3 && (

                <div className="typing-cont">

                    {/* Title */}
                    <p className="makes-me-feel-title">

                        {stage === 3
                            ? displayText
                            : "Makes Me Feel..."
                        }

                        {stage === 3 && isTyping && (
                            <span
                                className="typing-cursor"
                                aria-hidden="true"
                            >
                                |
                            </span>
                        )}
                    </p>

                    {/* Final hidden response */}
                    <div 
                        className="hidden-cont"
                        aria-live="polite"
                        aria-atomic="true"
                    >

                        {/* Actual response */}
                        <p className="makes-me-feel-text">

                            {stage === 5
                                ? displayText
                                : stage === 6
                                    ? makeMeFeel
                                    : ""
                            }

                            {stage === 5 && isTyping && (
                                <span
                                    className="typing-cursor"
                                    aria-hidden="true"
                                >
                                    |
                                </span>
                            )}
                        </p>

                        {/* Second Cover */}
                        <AnimatePresence>

                            {stage === 4 && (

                                <motion.button
                                    type="button"
                                    className="overlay-button"

                                    initial={{
                                        y: 0,
                                        opacity: 1,
                                    }}

                                    exit={{
                                        y: "-100%",
                                        opacity: 0,
                                    }}

                                    transition={{
                                        duration: 0.6,
                                        ease: "easeInOut",
                                    }}

                                    onClick={handleReveal}
                                >

                                    <span aria-hidden="true">✦</span>

                                    {" "}Click to Reveal{" "}
                                    
                                    <span aria-hidden="true">✦</span>
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            )}
        </motion.div>
    );
}