import { useEffect, useState } from "react";

const HERO_SLIDES = [
  { src: "/images/hero/slide-1.png", alt: "BOOZT בכיס במהלך אימון", position: "65% center" },
  { src: "/images/hero/slide-2.png", alt: "ריצה עם BOOZT", position: "center 40%" },
  { src: "/images/hero/slide-3.png", alt: "שימוש בפאוץ' BOOZT באימון", position: "60% center" },
  { src: "/images/hero/slide-4.png", alt: "אימון כוח עם BOOZT", position: "70% center" },
  { src: "/images/hero/slide-5.png", alt: "שימוש בפאוץ' BOOZT בחוץ", position: "55% 35%" },
  { src: "/images/hero/slide-6.png", alt: "BOOZT בדרך", position: "center center" },
];

const SLIDE_INTERVAL_MS = 3000;

export default function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="hero-slideshow" aria-hidden="true">
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.src}
          className={`hero-slideshow-slide${index === activeIndex ? " is-active" : ""}`}
          style={{ "--hero-position": slide.position }}
        >
          <img
            src={slide.src}
            alt=""
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={index === 0 ? "high" : "auto"}
          />
        </div>
      ))}
      <div className="hero-slideshow-overlay" />
    </div>
  );
}
