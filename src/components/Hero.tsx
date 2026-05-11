import Image from "next/image";
import s from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.card}>
        <div aria-hidden="true" className={s.orbTop} />
        <div aria-hidden="true" className={s.orbBottom} />

        <nav className={s.nav} aria-label="Main navigation">
          <a href="/" className={s.logo} aria-label="Nexbit home">
            <NexbitLogo />
            <span className={s.logoName}>Nexbit</span>
          </a>

          <ul className={s.navLinks}>
            {["Impacts", "Features", "How it works", "Blogs"].map((item) => (
              <li key={item}><a href="#">{item}</a></li>
            ))}
          </ul>

          <button className={s.navCta} type="button">Temlis</button>

          <button className={s.hamburger} type="button" aria-label="Open menu">
            <span /><span /><span />
          </button>
        </nav>

        <div className={s.content}>
          <div className={s.textCol}>
            <span className={s.badge}>Coming soon</span>

            <div className={s.headingGroup}>
              <h1 className={s.heading}>Get More Done. Without the Stress.</h1>
              <p className={s.body}>
                Plan, track, and complete your tasks in one simple, powerful workspace. Stay
                focused, collaborate better, and never miss a deadline again.
              </p>
            </div>

            <div className={s.buttons}>
              <button type="button" className={s.btnPrimary}>
                Download now
                <span className={s.btnIcon} aria-hidden="true">
                  <svg width="8" height="11" viewBox="0 0 8 11" fill="none">
                    <path d="M4 1v8M4 9L7 6M4 9L1 6" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
              <button type="button" className={s.btnSecondary}>Learn more</button>
            </div>
          </div>

          <div className={s.mockup}>
            <Image
              src="/assets/images/hero-phone-mockup.png"
              alt="Nexbit app on iPhone showing task management interface"
              width={1371}
              height={1245}
              priority
            />
          </div>
        </div>

        <div className={s.rating}>
          <div className={s.stars} aria-label="Rated 4.9 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} />)}
          </div>
          <span className={s.ratingText}>4.9/5 average rating</span>
        </div>
      </div>
    </section>
  );
}

function NexbitLogo() {
  return (
    <svg width="24" height="27" viewBox="0 0 24 27" fill="none" aria-hidden="true">
      <path d="M12 2L20 7V20L12 25L4 20V7L12 2Z" stroke="white" strokeWidth="2.69" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8L16 10.5V15.5L12 18L8 15.5V10.5L12 8Z" fill="white" fillOpacity="0.4" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#ede87e" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
