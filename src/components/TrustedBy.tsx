"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";
import s from "./TrustedBy.module.css";

gsap.registerPlugin(useGSAP);

const logos = [
	{ id: "vision-1", src: "/assets/images/logo-vision.png", alt: "Vision" },
	{ id: "network-1", src: "/assets/images/logo-network.png", alt: "Network" },
	{ id: "flash", src: "/assets/images/logo-flash.png", alt: "Flash" },
	{ id: "cactus", src: "/assets/images/logo-cactus.png", alt: "Cactus" },
	{ id: "vision-2", src: "/assets/images/logo-vision-2.png", alt: "Vision" },
	{ id: "greenish", src: "/assets/images/logo-greenish.png", alt: "Greenish" },
	{ id: "vision-3", src: "/assets/images/logo-vision.png", alt: "Vision" },
	{ id: "network-2", src: "/assets/images/logo-network.png", alt: "Network" },
];

export default function TrustedBy() {
	const logoTrackRef = useRef<HTMLUListElement>(null);

	useGSAP(
		() => {
			const track = logoTrackRef.current;
			if (!track) return;

			const tween = gsap.to(track, {
				xPercent: -50,
				duration: 22,
				ease: "none",
				repeat: -1,
			});

			return () => tween.kill();
		},
		{ scope: logoTrackRef },
	);

	return (
		<section className={s.trustedBy}>
			<div className={s.inner}>
				<p className={s.label}>
					Trusted by
					<br />
					Worldwide Company
				</p>
				<div className={s.logoViewport}>
					<ul
						ref={logoTrackRef}
						className={s.logos}
						aria-label="Trusted by these companies"
					>
						{[...logos, ...logos].map((logo, index) => (
							<li
								key={`${logo.id}-${index < logos.length ? "a" : "b"}`}
								className={s.logoItem}
							>
								<Image
									src={logo.src}
									alt={index < logos.length ? logo.alt : ""}
									width={240}
									height={72}
									loading="lazy"
								/>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
