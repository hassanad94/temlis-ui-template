"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import s from "./FeatureShowcase.module.css";

gsap.registerPlugin(useGSAP);

const featureCards = [
	{
		title: "Smart Task Organization",
		description:
			"Create, prioritize, and categorize tasks with ease. Use tags, due dates, and custom lists to stay on top of everything.",
		visual: "stack",
	},
	{
		title: "Deadline Reminders",
		description:
			"Never miss important due dates with gentle reminders and a clear view of what needs your attention next.",
		visual: "calendar",
	},
	{
		title: "Progress Tracking",
		description:
			"See exactly how your work is moving forward with simple progress states and visual task summaries.",
		visual: "progress",
	},
	{
		title: "Team Collaboration",
		description:
			"Assign tasks, leave comments, share files, and track progress in real-time—no more endless back-and-forth.",
		visual: "team",
	},
];

export default function FeatureShowcase() {
	const sectionRef = useRef<HTMLElement>(null);
	const cardRef = useRef<HTMLDivElement>(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const activeFeature = featureCards[activeIndex];

	useGSAP(
		() => {
			const card = cardRef.current;
			if (!card) return;

			gsap.fromTo(
				card,
				{ autoAlpha: 0, y: 18, scale: 0.985 },
				{ autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" },
			);
		},
		{ scope: sectionRef, dependencies: [activeIndex], revertOnUpdate: true },
	);

	const goToPrevious = () => {
		setActiveIndex(
			(current) => (current - 1 + featureCards.length) % featureCards.length,
		);
	};

	const goToNext = () => {
		setActiveIndex((current) => (current + 1) % featureCards.length);
	};

	return (
		<section
			ref={sectionRef}
			id="features"
			className={s.section}
			data-section="features"
			data-pencil-id="zVQYG"
			data-pencil-name="Features"
		>
			<div className={s.container}>
				<header className={s.header}>
					<span className={s.badge}>Our features</span>
					<h2>Features designed for your success.</h2>
					<p>
						Explore the features designed to keep you organized and on track.
					</p>
				</header>

				<div
					className={s.carousel}
					data-pencil-id="Uqtay"
					data-pencil-name="Features"
				>
					<div ref={cardRef} className={s.cardShell}>
						<article className={s.card} data-pencil-name="Feature Card">
							<div className={s.visual} aria-hidden="true">
								<Visual type={activeFeature.visual} />
							</div>
							<div className={s.copy}>
								<span className={s.icon}>{activeIndex + 1}</span>
								<h3>{activeFeature.title}</h3>
								<p>{activeFeature.description}</p>
							</div>
						</article>
					</div>

					<div className={s.controls}>
						<button
							type="button"
							onClick={goToPrevious}
							aria-label="Show previous feature"
						>
							←
						</button>
						<div className={s.dots}>
							{featureCards.map((card, index) => (
								<button
									type="button"
									key={card.title}
									className={index === activeIndex ? s.activeDot : ""}
									onClick={() => setActiveIndex(index)}
									aria-label={`Show ${card.title}`}
								/>
							))}
						</div>
						<button
							type="button"
							onClick={goToNext}
							aria-label="Show next feature"
						>
							→
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}

function Visual({ type }: { type: string }) {
	if (type === "calendar") {
		const days = [
			"mon",
			"tue",
			"wed",
			"thu",
			"fri",
			"sat",
			"sun",
			"next-mon",
			"next-tue",
			"next-wed",
			"next-thu",
			"next-fri",
		];
		return (
			<div className={s.calendar}>
				{days.map((day, i) => (
					<span key={day} className={i === 5 || i === 9 ? s.active : ""} />
				))}
			</div>
		);
	}
	if (type === "progress") {
		return (
			<div className={s.progressBox}>
				<b>82%</b>
				<span />
				<span />
				<span />
			</div>
		);
	}
	if (type === "team") {
		return (
			<div className={s.teamBox}>
				<span />
				<span />
				<span />
				<b>+8</b>
			</div>
		);
	}
	return (
		<div className={s.stack}>
			{["Research", "Wireframe", "Launch"].map((item) => (
				<span key={item}>{item}</span>
			))}
		</div>
	);
}
