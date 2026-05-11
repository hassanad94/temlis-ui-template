import s from "./BlogArticles.module.css";

const posts = [
	{
		title: "3 Proven Productivity Hacks to Done in Less Time",
		description:
			"Discover simple yet powerful techniques to stay focused and complete tasks efficiently.",
		visual: "phone",
	},
	{
		title: "How to Effectively Manage Your Daily To-Do List.",
		description:
			"Learn the art of prioritization and time management for a stress-free workflow.",
		visual: "cards",
	},
	{
		title: "The Power of Collaboration: How Teams Can Work Smarter",
		description:
			"Explore strategies to improve team communication and productivity with the right tools.",
		visual: "team",
	},
	{
		title: "Mastering Work-Life Balance: Tips for Remote Professionals",
		description:
			"Find out how to set boundaries and stay productive while working from home.",
		visual: "priority",
	},
];

export default function BlogArticles() {
	return (
		<section
			id="blogs"
			className={s.section}
			data-section="blog-articles"
			data-pencil-id="kNsmt"
			data-pencil-name="How it work"
		>
			<div className={s.header}>
				<div className={s.headingGroup}>
					<span className={s.badge}>Blog and articles</span>
					<h2>Stories, Tips &amp; Smart Workflows</h2>
					<p>
						Explore ideas, tools, and real-life stories to help you work better
						and live easier.
					</p>
				</div>
				<div className={s.arrows} aria-hidden="true">
					<span>←</span>
					<span>→</span>
				</div>
			</div>

			<div
				className={s.posts}
				data-pencil-id="b3qDFa"
				data-pencil-name="Frame 2147227422"
			>
				{posts.map((post) => (
					<article
						className={s.post}
						key={post.title}
						data-pencil-name="Feature Card"
					>
						<div className={s.visual} aria-hidden="true">
							<Visual type={post.visual} />
						</div>
						<div className={s.copy}>
							<h3>{post.title}</h3>
							<p>{post.description}</p>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

function Visual({ type }: { type: string }) {
	return (
		<div className={`${s.visualInner} ${s[type]}`}>
			<span className={s.date}>January 14, 2026</span>
			<div className={s.mockCard}>
				<b>
					{type === "phone"
						? "Today"
						: type === "priority"
							? "Top Priority"
							: "Project"}
				</b>
				<i />
			</div>
			<div className={s.mockCardSmall}>
				<i />
				<i />
				<i />
			</div>
		</div>
	);
}
