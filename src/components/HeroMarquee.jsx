import { MARQUEE_ITEMS } from "../data/marqueeContent";
import { MARQUEE_TILE_HEIGHT, MARQUEE_TILE_WIDTH } from "../generated/marquee-meta.js";

export default function HeroMarquee() {
  return (
    <div
      className="hero-marquee"
      role="region"
      aria-label={`יתרונות BOOZT: ${MARQUEE_ITEMS.join(", ")}`}
    >
      <div
        className="hero-marquee-tile"
        aria-hidden="true"
        style={{
          "--marquee-tile-width": `${MARQUEE_TILE_WIDTH}px`,
          "--marquee-tile-height": `${MARQUEE_TILE_HEIGHT}px`,
        }}
      />
    </div>
  );
}
