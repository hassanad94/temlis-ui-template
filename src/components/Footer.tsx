import s from "./Footer.module.css";

export default function Footer() {
	return (
		<footer
			className={s.footer}
			data-section="footer"
			data-pencil-id="toQPu"
			data-pencil-name="Footer"
		>
			<div
				className={s.top}
				data-pencil-id="YAerE"
				data-pencil-name="Logo and Tagline"
			>
				<div className={s.brandIntro}>
					<a href="/" className={s.logo} aria-label="Nexbit home">
						<NexbitMark />
						<span>Nexbit</span>
					</a>
					<p>
						Simplify your workflow, collaborate with your team, and get more
						done — all in one app.
					</p>
				</div>

				<div className={s.contactSocial}>
					<address className={s.contact}>
						<strong>Our Office</strong>
						<a href="mailto:Nextbit@company.com">Nextbit@company.com</a>
						<a href="tel:+198763991873">+198763991873</a>
						<span>456 Elm Street, Suite 3, Los Angeles, CA 90001, USA</span>
					</address>

					<div className={s.social}>
						<strong>Follow Us</strong>
						<div>
							<a href="/" aria-label="Follow on X">
								𝕏
							</a>
							<a href="/" aria-label="Follow on Instagram">
								◎
							</a>
							<a href="/" aria-label="Follow on LinkedIn">
								in
							</a>
						</div>
					</div>
				</div>
			</div>

			<div
				className={s.bottomBrand}
				aria-hidden="true"
				data-pencil-id="dfGIK"
				data-pencil-name="Frame 2147227424"
			>
				<NexbitMark large />
				<span>Nexbit</span>
			</div>

			<div className={s.bottom}>
				<nav aria-label="Footer links" className={s.links}>
					<a href="/">Webflow Templates</a>
					<span>·</span>
					<a href="/">Framer Templates</a>
					<span>·</span>
					<a href="/">Temlis.com</a>
				</nav>
				<p>
					© 2026 Nexbit by <strong>Temlis</strong>
				</p>
			</div>
		</footer>
	);
}

function NexbitMark({ large = false }: { large?: boolean }) {
	return (
		<svg
			className={large ? s.markLarge : s.mark}
			viewBox="0 0 24 27"
			fill="none"
			aria-hidden="true"
		>
			<path
				d="M12 2L20 7V20L12 25L4 20V7L12 2Z"
				stroke="currentColor"
				strokeWidth="2.69"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M12 8L16 10.5V15.5L12 18L8 15.5V10.5L12 8Z"
				fill="currentColor"
				fillOpacity="0.4"
			/>
		</svg>
	);
}
