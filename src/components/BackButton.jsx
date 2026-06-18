import { Link } from "react-router-dom";

function BackChevron({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export default function BackButton({ to, label = "חזור", compact = false, className = "" }) {
  return (
    <Link
      to={to}
      aria-label={label}
      className={`inline-flex touch-manipulation items-center gap-2 rounded-full border transition hover:border-cyan-300/40 hover:bg-cyan-300/10 ${
        compact
          ? "min-h-11 min-w-11 justify-center border-white/10 bg-white/[0.04] p-2.5 text-white"
          : "min-h-12 border-cyan-300/30 bg-cyan-300/10 px-5 py-3 text-sm font-black text-cyan-100 shadow-[0_0_24px_rgba(56,189,248,0.12)] hover:text-white"
      } ${className}`}
    >
      <BackChevron className="h-5 w-5 shrink-0" />
      {!compact && label}
    </Link>
  );
}
