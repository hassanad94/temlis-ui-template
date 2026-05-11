import Image from "next/image";
import setupAccountImage from "../../images/image-import-4.png";
import getToWorkImage from "../../images/image-import-9.png";
import s from "./HowItWorks.module.css";

const steps = [
	{
		step: "Step 1",
		title: "Download Appo",
		description: "Appo is available on App Store and Play Store.",
		featured: true,
	},
	{
		step: "Step 2",
		title: "Set up your account",
		description: "Easily create your profile and start adding tasks.",
		image: setupAccountImage,
		imageAlt: "Appo home screen showing account setup and project overview",
	},
	{
		step: "Step 3",
		title: "Get to work",
		description: "Organize your tasks, track progress, and achieve more.",
		image: getToWorkImage,
		imageAlt: "Appo task list screen showing active work items",
	},
];

export default function HowItWorks() {
	return (
		<section
			id="how-it-works"
			className={s.section}
			data-section="how-it-works"
			data-pencil-id="z9KqUY"
			data-pencil-name="How it work"
		>
			<div className={s.header}>
				<span className={s.badge}>How it works</span>
				<h2>Get started in 3 simple steps.</h2>
				<p>Explore the features designed to keep you organized and on track.</p>
			</div>

			<div
				className={s.steps}
				data-pencil-id="UdJ5D"
				data-pencil-name="Frame 2147227212"
			>
				{steps.map((step) => (
					<article
						className={`${s.stepCard} ${step.featured ? s.featured : ""}`}
						key={step.step}
						data-pencil-name="Step Card"
					>
						<div className={s.stepCopy}>
							<span className={s.stepBadge}>{step.step}</span>
							<div>
								<h3>{step.title}</h3>
								<p>{step.description}</p>
							</div>
						</div>
						{step.featured ? (
							<div className={s.phoneStage} aria-hidden="true">
								<PhoneMockup />
								<span className={s.storeA}>App Store</span>
								<span className={s.storeB}>Google Play</span>
							</div>
						) : step.image ? (
							<div
								className={s.cardImageStage}
								data-section="how-it-works-step-image"
								data-pencil-name={`${step.title} image`}
							>
								<Image
									src={step.image}
									alt={step.imageAlt}
									className={s.cardImage}
									sizes="(max-width: 767px) 45vw, (max-width: 991px) 180px, 156px"
								/>
							</div>
						) : null}
					</article>
				))}
			</div>
		</section>
	);
}

function PhoneMockup() {
	return (
		<div className={s.phone}>
			<div className={s.speaker} />
			<div className={s.phoneHeader} />
			{["Plan sprint", "Design review", "Ship update"].map((item) => (
				<span key={item}>{item}</span>
			))}
		</div>
	);
}
