import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";

import StoryCover from "./animations/StoryCover";
import Intro from "../storyScenes/IntroScene";
import MakeMeFeelScene from "../storyScenes/MakeMeFeelScene";
import MemoriesScene from "../storyScenes/MemoriesScene";
import FavoriteThingsScene from "../storyScenes/FavoriteThingsScene";
import ToBeSaidScene from "../storyScenes/ToBeSaidScene";

/* Story Scene Directions */
const sceneDirections = [
	{
		initial: "Press Begin Love Story to open your card.",
	},
	{
		initial: "Click on the envelope to open it.",
		complete: "Your next scene awaits, click the arrow to continue.",
	},
	{
		initial: "Click on the fields to reveal the messages.",
		complete: "Your next scene awaits, click the arrow to continue.",
	},
	{
		initial: "Swipe or click the cards to reveal the memories.",
		complete: "Your next scene awaits, click the arrow to continue.",
	},
	{
		initial: "Tap the hearts to discover the little things your sender loves",
		complete: "Your next scene awaits, click the arrow to continue.",
	},
	{
		initial: "Click on the envelope to reveal what is not said enough",
		complete: "Your story card is complete!",
	},
];

/* Forward arrow pulse once a scene is complete */
const nextButtonVariants = {
	idle: {
		scale: 1,
		x: 0,
		y: 0,
		boxShadow: "0 0 0 rgba(214, 91, 116, 0)",
		borderColor: "transparent",
		transition: {
			duration: 0.3,
			ease: "easeOut",
		},
	},
	ready: {
		scale: 1,
		x: 0,
		borderColor: "var(--soft-pink)",
		boxShadow: [
			"0 0 14px rgba(214, 91, 116, 0.10)",
			"0 0 14px rgba(214, 91, 116, 0.30)",
			"0 0 14px rgba(214, 91, 116, 0.10)",
		],
		transition: {
			duration: 1.6,
			repeat: Infinity,
			repeatDelay: 2,
			ease: "easeInOut",
		},
	},
};

/*
 * Plays a Story Card scene by scene.
 * Used by the recipient's view and by the live preview on the create page
 * (preview only changes the class names).
 */
export default function StoryPlayer({ card, preview = false }) {
	const [currentScene, setCurrentScene] = useState(0);
	const [sceneComplete, setSceneComplete] = useState(false);
	const [isView, setIsView] = useState(false);

	const suffix = preview ? "-preview" : "";

	/* Cover finished opening -> go to the first real scene */
	const handleCoverOpened = useCallback(() => {
		setCurrentScene(1);
		setSceneComplete(false);
	}, []);

	/* Story Scenes to be displayed */
	const storyScenes = [
		{
			title: "Cover",
			component: StoryCover,
			props: {
				isOpen: isView,
				onComplete: handleCoverOpened,
			},
		},
		{
			title: "Introductory card",
			component: Intro,
			props: {
				to: card.to,
				from: card.from,
				message: card.message,
				sparkle: card.sparkle,
				color: card.color,
				onComplete: setSceneComplete,
			},
		},
		{
			title: "How you make me feel",
			component: MakeMeFeelScene,
			props: {
				theWayYou: card.theWayYou,
				makeMeFeel: card.makeMeFeel,
				color: card.color,
				onComplete: setSceneComplete,
			},
		},
		{
			title: "Our Memories",
			component: MemoriesScene,
			props: {
				memories: card.memories,
				onComplete: setSceneComplete,
			},
		},
		{
			title: "My favorite things about you",
			component: FavoriteThingsScene,
			props: {
				favoriteThingYouDo: card.favoriteThingYouDo,
				favoritePhysicalThingAboutYou: card.favoritePhysicalThingAboutYou,
				favoriteThingYouSay: card.favoriteThingYouSay,
				favoriteThingWeDoTogether: card.favoriteThingWeDoTogether,
				onComplete: setSceneComplete,
			},
		},
		{
			title: "Things that go left unsaid",
			component: ToBeSaidScene,
			props: {
				toBeSaid: card.toBeSaid,
				color: card.color,
				sparkle: card.sparkle,
				onComplete: setSceneComplete,
			},
		},
	];

	const lastScene = storyScenes.length - 1;
	const progress = (currentScene / lastScene) * 100;
	const Scene = storyScenes[currentScene].component;

	/* Begin / Reset */
	const handleStoryToggle = () => {
		setCurrentScene(0);
		setSceneComplete(false);
		setIsView((previous) => !previous);
	};

	return (
		<>
			{/* Navigation */}
			<div className={`story-nav-cont${suffix}`}>

				{/* Back Arrow */}
				<button
					className="view-story-nav-btn"
					type="button"
					onClick={() => {
						setSceneComplete(false);
						setCurrentScene((prev) => Math.max(prev - 1, 1));
					}}
					aria-label="Go to previous story scene"
					disabled={currentScene <= 1}
				>
					<FontAwesomeIcon
						icon={faArrowLeft}
						aria-hidden="true"
					/>
				</button>

				{/* View Story Button */}
				<button
					className="view-story-btn"
					type="button"
					onClick={handleStoryToggle}
				>
					{isView ? "Reset" : "Begin Love Story"}
				</button>

				{/* Forward Arrow */}
				<motion.button
					className="view-story-nav-btn"
					type="button"
					onClick={() => {
						setSceneComplete(false);
						setCurrentScene((prev) => Math.min(prev + 1, lastScene));
					}}
					aria-label="Go to next story scene"
					disabled={
						!isView ||
						!sceneComplete ||
						currentScene === lastScene
					}
					animate={
						sceneComplete && currentScene < lastScene
							? "ready"
							: "idle"
					}
					whileHover={sceneComplete ? { y: -6 } : undefined}
					variants={nextButtonVariants}
				>
					<FontAwesomeIcon
						icon={faArrowRight}
						aria-hidden="true"
					/>
				</motion.button>
			</div>

			{/* Scene Directions */}
			<div
				className={`scene-directions-cont${suffix}`}
				role="status"
				aria-live="polite"
			>
				<p>
					{sceneDirections[currentScene]?.[
						sceneComplete ? "complete" : "initial"
					]}
				</p>
			</div>

			{/* Scene Progress Bar */}
			<div
				className={`story-progress${suffix}`}
				aria-hidden="true"
			>
				<div
					className="story-progress-fill"
					style={{
						width: `${progress}%`,
					}}
				/>
			</div>

			{/* Screen Reader Status */}
			<p className="sr-only" role="status">
				{storyScenes[currentScene].title}.
				Story scene {currentScene + 1} of {storyScenes.length}
			</p>

			{/* Story */}
			<div
				className={`story-preview-view${suffix} ${isView ? "show" : ""}`}
			>
				<div
					className={`story-content${suffix} ${
						isView ? "story-content-open" : ""
					}`}
				>
					<div
						className={`story-scene${suffix}`}
						role="region"
						aria-label={`Story scene ${currentScene + 1} of ${storyScenes.length}`}
						aria-hidden={!isView}
					>
						<div>
							<Scene {...storyScenes[currentScene].props} />
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
