import { Fragment, useEffect, useRef, useState } from "react";
import StepIcon from "../StepIcon";
import SectionTitle from "../SectionTitle";

const HOW_IT_WORKS_STEPS = [
  {
    label: "STEP 1",
    title: "מניחים פאוץ׳ אחד בנוחות בין הלחי לחניכיים.",
    icon: "pouch",
  },
  {
    label: "STEP 2",
    title: "רעננות מיידית ותחושת פה נקייה - מרגישים את הקפאין מתחיל לעבוד.",
    icon: "fresh",
  },
  {
    label: "STEP 3",
    title: "משאירים את הפאוץ׳ למשך 10–40 דקות בזמן שהאנרגיה והפוקוס משתחררים בהדרגה.",
    icon: "clock",
  },
  {
    label: "STEP 4",
    title: "אנרגיה ממוקדת בלי נפילה, ותחושת רעננות שנשארת לאורך זמן.",
    icon: "shield",
  },
];

function StepConnector({ index, isVisible }) {
  return (
    <div
      className="how-step-connector"
      aria-hidden="true"
      style={{ transitionDelay: `${index * 120 + 80}ms` }}
      data-visible={isVisible ? "true" : "false"}
    >
      <span className="how-step-connector-line" />
      <span className="how-step-connector-arrow" />
    </div>
  );
}

export default function HowItWorksSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className={`how-it-works-section px-4 py-16 sm:px-6 lg:px-8${isVisible ? " is-visible" : ""}`}
    >
      <div className="how-it-works-glow" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle
          className="how-it-works-header"
          eyebrow="How It Works"
          title="איך זה עובד?"
          text="ארבעה שלבים פשוטים לשימוש נקי, נוח וממוקד."
        />

        <div className="how-it-works-track mt-10 sm:mt-14">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const isLast = index === HOW_IT_WORKS_STEPS.length - 1;
            const stepNumber = index + 1;

            return (
              <Fragment key={step.label}>
                <article
                  className={`how-step-card boozt-card${isLast ? " how-step-card--final" : ""}${isVisible ? " is-visible" : ""}`}
                  style={{ transitionDelay: `${index * 140}ms` }}
                >
                  <span className="how-step-number" aria-hidden="true">
                    {stepNumber}
                  </span>

                  <div className="how-step-icon-wrap">
                    <StepIcon type={step.icon} />
                  </div>

                  <div
                    dir="ltr"
                    className="how-step-label mx-auto mt-4 inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1.5 text-xs font-black tracking-wide text-cyan-100 sm:mt-5 sm:px-5 sm:py-2 sm:text-sm"
                  >
                    {step.label}
                  </div>

                  <p className="how-step-text mt-3 text-sm font-semibold leading-6 text-slate-300 sm:mt-5 sm:min-h-[112px] sm:text-base sm:leading-7">
                    {step.title}
                  </p>
                </article>

                {!isLast ? <StepConnector index={index} isVisible={isVisible} /> : null}
              </Fragment>
            );
          })}
        </div>

        <p className="how-it-works-footnote mt-8 text-sm leading-6 text-slate-500 sm:mt-10">
          יש להשתמש בהתאם להוראות השימוש שעל גבי האריזה.
        </p>
      </div>
    </section>
  );
}
