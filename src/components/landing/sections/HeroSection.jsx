import HeroMarquee from "../../HeroMarquee";
import HeroSlideshow from "../../HeroSlideshow";
import { LANDING_IMAGES } from "../../../data/landingAssets";

export default function HeroSection() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-visual relative overflow-hidden">
        <HeroSlideshow />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <div className="hero-content">
            <p dir="ltr" className="mx-auto mb-5 inline-flex justify-center rounded-full border border-white/20 bg-black/25 px-4 py-2 text-center text-sm font-semibold text-cyan-100 shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-sm">
              Energy • Focus • Fresh
            </p>
            <h1 dir="ltr" className="mx-auto max-w-3xl text-center text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              <span className="inline-flex items-center justify-center drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
                <img src={LANDING_IMAGES.logoTransparent} alt="BOOZT" className="hero-title-logo" />
              </span>
              <span className="block bg-gradient-to-l from-cyan-200 via-sky-400 to-blue-600 bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(0,0,0,0.7)]">
                YOUR ENERGY
              </span>
            </h1>
            <p className="hero-tagline mt-6 mx-auto max-w-2xl text-2xl leading-relaxed sm:text-3xl">
              הדרך החדשה לצרוך אנרגיה
            </p>
            <div className="mt-8 flex flex-row flex-wrap items-center justify-center gap-2 sm:gap-3">
              <a
                href="#product"
                className="rounded-full bg-cyan-400 px-4 py-2.5 text-center text-sm font-black text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-200 electric-glow whitespace-nowrap sm:px-8 sm:py-4 sm:text-base"
              >
                אני רוצה להזמין
              </a>
              <a
                href="#how-it-works"
                className="hero-secondary-cta rounded-full border border-white/25 bg-black/20 px-4 py-2.5 text-center text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-300/70 hover:bg-black/30 hover:text-cyan-100 whitespace-nowrap sm:px-8 sm:py-4 sm:text-base"
              >
                איך זה עובד?
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-marquee-wrap relative z-10">
        <HeroMarquee />
      </div>
    </section>
  );
}
