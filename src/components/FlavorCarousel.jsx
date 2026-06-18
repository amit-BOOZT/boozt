import { useRef, useState } from "react";
import { FLAVOR_CAROUSEL_SLIDES } from "../data/flavors";
import FlavorMixBundleCard from "./FlavorMixBundleCard";
import FlavorProductCard from "./FlavorProductCard";

export default function FlavorCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef(null);

  const scrollToSlide = (index) => {
    const carousel = carouselRef.current;
    const card = carousel?.children[index];
    if (!carousel || !card) return;

    carousel.scrollTo({
      left: Math.max(0, card.offsetLeft - 16),
      behavior: "smooth",
    });
    setActiveSlide(index);
  };

  const handleCarouselScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const center = carousel.scrollLeft + carousel.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(carousel.children).forEach((child, index) => {
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const distance = Math.abs(center - childCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveSlide(closestIndex);
  };

  return (
    <div className="flavor-carousel-shell">
      <div className="flavor-carousel-fade flavor-carousel-fade--start" aria-hidden="true" />
      <div className="flavor-carousel-fade flavor-carousel-fade--end" aria-hidden="true" />

      <div
        ref={carouselRef}
        dir="ltr"
        onScroll={handleCarouselScroll}
        className="flavor-carousel-track"
        role="region"
        aria-roledescription="carousel"
        aria-label="בחירת טעם"
      >
        {FLAVOR_CAROUSEL_SLIDES.map((slide, index) => (
          <div key={slide.id} className="flavor-carousel-slide">
            {slide.type === "flavor" ? (
              <FlavorProductCard flavor={slide.flavor} isActive={index === activeSlide} />
            ) : (
              <FlavorMixBundleCard isActive={index === activeSlide} />
            )}
          </div>
        ))}
      </div>

      <div className="flavor-carousel-pagination lg:hidden" role="tablist" aria-label="ניווט בין כרטיסיות">
        {FLAVOR_CAROUSEL_SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={index === activeSlide}
            aria-label={slide.ariaLabel}
            onClick={() => scrollToSlide(index)}
            className={`flavor-carousel-dot${index === activeSlide ? " is-active" : ""}`}
          />
        ))}
      </div>

      <p className="flavor-carousel-hint lg:hidden">החליקו לבחירת טעם</p>
    </div>
  );
}
