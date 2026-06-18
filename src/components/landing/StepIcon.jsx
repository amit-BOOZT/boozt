import { LANDING_IMAGES } from "../../data/landingAssets";

export default function StepIcon({ type }) {
  const common = "mx-auto h-14 w-14 text-[#9df6ff] drop-shadow-[0_0_12px_rgba(157,246,255,0.42)] sm:h-20 sm:w-20";
  const imageClass = "mx-auto h-16 w-16 object-contain drop-shadow-[0_0_18px_rgba(59,130,246,0.55)] sm:h-24 sm:w-24";
  const props = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  if (type === "pouch") {
    return (
      <img src={LANDING_IMAGES.howStepOneIcon} alt="" className={imageClass} aria-hidden="true" />
    );
  }

  if (type === "fresh") {
    return (
      <img src={LANDING_IMAGES.howStepTwoIcon} alt="" className={imageClass} aria-hidden="true" />
    );
  }

  if (type === "clock") {
    return (
      <svg viewBox="0 0 96 96" className={common} {...props}>
        <circle cx="48" cy="48" r="32" />
        <path d="M48 28v21l15 10" />
        <path d="M48 12v7M48 77v7M12 48h7M77 48h7" opacity="0.65" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 96 96" className={common} {...props}>
      <path d="M48 12 76 24v22c0 20-12 33-28 40-16-7-28-20-28-40V24l28-12Z" />
      <path d="M35 50c3 6 9 10 13 10s10-4 13-10" />
      <path d="M38 38h.1M58 38h.1" />
    </svg>
  );
}
