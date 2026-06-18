import { LANDING_IMAGES } from "../../../data/landingAssets";

const POUCH_FEATURES = ['65 מ"ג קפאין', "ויטמין C", "ללא סוכר", "טעם טעים", "ריח פה רענן"];

const POUCH_CONNECTORS = [
  { startY: 22, endY: 10 },
  { startY: 36, endY: 30 },
  { startY: 50, endY: 50 },
  { startY: 64, endY: 70 },
  { startY: 78, endY: 90 },
];

function PouchFeatureRow({ label, index }) {
  return (
    <div className="pouch-feature-row" style={{ animationDelay: `${index * 80}ms` }}>
      <article dir="rtl" className="pouch-feature-chip">
        <span className="pouch-feature-dot" aria-hidden="true" />
        <p>{label}</p>
      </article>
    </div>
  );
}

export default function PouchContentsSection() {
  return (
    <section className="pouch-contents-section px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p dir="ltr" className="text-center text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
          What&apos;s Inside
        </p>
        <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">מה יש בפאוץ&apos; ?</h2>

        <p className="mx-auto mt-4 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-sm leading-7 text-slate-400 sm:text-base">
          <span>אנרגיה, פוקוס ורעננות בפאוץ&apos; אחד של</span>
          <img
            src={LANDING_IMAGES.logoTransparent}
            alt="BOOZT"
            className="inline-block h-5 w-auto align-middle sm:h-6"
          />
        </p>

        <div dir="ltr" className="pouch-diagram mt-12 lg:mt-14">
          <div className="pouch-visual">
            <div className="pouch-visual-glow" aria-hidden="true" />
            <img
              src={LANDING_IMAGES.pouchProduct}
              alt="פאוץ' BOOZT"
              className="pouch-visual-image"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="pouch-diagram-content">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pouch-connectors-svg pouch-connectors-mobile sm:hidden"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="pouch-arrowhead-mobile"
                  markerWidth="4"
                  markerHeight="4"
                  refX="3.5"
                  refY="2"
                  orient="auto"
                >
                  <path d="M0 0 L4 2 L0 4 Z" fill="rgba(56,189,248,0.9)" />
                </marker>
              </defs>
              {POUCH_CONNECTORS.map(({ startY, endY }, index) => (
                <g key={`mobile-${POUCH_FEATURES[index]}`}>
                  <circle cx="1.5" cy={startY} r="1.1" className="pouch-connector-node pouch-connector-node-mobile" />
                  <line
                    x1="1.5"
                    y1={startY}
                    x2="42"
                    y2={endY}
                    className="pouch-connector-line pouch-connector-line-mobile"
                    markerEnd="url(#pouch-arrowhead-mobile)"
                  />
                </g>
              ))}
            </svg>

            <div className="pouch-connectors hidden sm:flex" aria-hidden="true">
              <svg viewBox="0 0 48 100" preserveAspectRatio="none" className="pouch-connectors-svg">
                <defs>
                  <marker id="pouch-arrowhead" markerWidth="5" markerHeight="5" refX="4.5" refY="2.5" orient="auto">
                    <path d="M0 0 L5 2.5 L0 5 Z" fill="rgba(56,189,248,0.95)" />
                  </marker>
                </defs>
                {POUCH_CONNECTORS.map(({ startY, endY }, index) => (
                  <g key={POUCH_FEATURES[index]}>
                    <circle cx="0" cy={startY} r="1.4" className="pouch-connector-node" />
                    <line
                      x1="0"
                      y1={startY}
                      x2="44"
                      y2={endY}
                      className="pouch-connector-line"
                      markerEnd="url(#pouch-arrowhead)"
                    />
                  </g>
                ))}
              </svg>
            </div>

            <div className="pouch-features-list">
              {POUCH_FEATURES.map((label, index) => (
                <PouchFeatureRow key={label} label={label} index={index} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center sm:mt-12">
          <p className="pouch-health-approval" role="note">
            <span className="pouch-health-approval-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3.5 18.5 6v5.8c0 4.1-2.7 7.9-6.5 9.2-3.8-1.3-6.5-5.1-6.5-9.2V6L12 3.5Z"
                />
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.75 12.1 2.1 2.1 4.4-4.5" />
              </svg>
            </span>
            <span className="pouch-health-approval-text">מאושר על ידי משרד הבריאות</span>
          </p>
        </div>
      </div>
    </section>
  );
}
