import SectionTitle from "../SectionTitle";

// Sections kept for future landing experiments. Not mounted on the current homepage.
const TRUST_BADGES = [
  "ללא סוכר",
  "ללא ניקוטין",
  "65mg קפאין לפאוץ׳",
  "20 פאוצ׳ים",
  "נוח לנשיאה",
  "ללא נפילות אנרגיה",
];

const WHY_BENEFITS = [
  ["אנרגיה בלי לשתות", "בלי פחית, בלי כוס קפה ובלי לעצור את היום."],
  ["פוקוס לאורך היום", "פתרון נוח לרגעים שבהם צריך להישאר חד — בעבודה, בלימודים או לפני אימון."],
  ["ללא סוכר", "חלופה נקייה יותר למשקאות אנרגיה ממותקים."],
  ["תמיד בכיס", "קופסה קומפקטית שאפשר לקחת לכל מקום."],
];

const PRODUCT_DETAILS = ["65mg קפאין לפאוץ׳", "20 pouches", "Sugar-free", "Mint"];

export function AnnouncementBar() {
  return (
    <section className="border-b border-cyan-300/10 bg-black/50 px-4 py-3 text-center text-sm font-semibold tracking-wide text-cyan-100 shadow-[0_0_30px_rgba(56,189,248,0.08)]">
      קטגוריית אנרגיה חדשה בדרך לישראל · BOOZT Mint · ללא סוכר וללא ניקוטין
    </section>
  );
}

export function TrustBadges() {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {TRUST_BADGES.map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-center text-sm font-bold text-slate-200 transition duration-300 hover:border-cyan-300/35 hover:bg-cyan-300/[0.07] hover:text-white"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductSection() {
  return (
    <section id="product" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="boozt-card rounded-[2rem] p-7 sm:p-10">
          <p dir="ltr" className="text-center text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
            Product
          </p>
          <h2 dir="ltr" className="mt-4 text-center text-3xl font-black sm:text-5xl">
            BOOZT Mint
          </h2>
          <p dir="ltr" className="mt-5 text-center text-lg leading-8 text-slate-300">
            Energy • Focus • Fresh
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {PRODUCT_DETAILS.map((detail) => (
              <div
                key={detail}
                dir="ltr"
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-center text-sm font-bold text-slate-200 transition duration-300 hover:border-cyan-300/35 hover:bg-cyan-300/[0.07] hover:text-white"
              >
                {detail}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center gap-4 rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.06] p-5 sm:flex-row sm:justify-center sm:items-center sm:justify-center">
            <div>
              <p className="text-sm text-slate-400">מחיר השקה משוער</p>
              <p className="mt-1 text-4xl font-black text-white">₪35</p>
            </div>
            <a
              href="#lead"
              className="rounded-full bg-cyan-400 px-8 py-4 text-center font-black text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-200 electric-glow"
            >
              הוסף להזמנה
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyBooztSection() {
  return (
    <section id="why" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Why BOOZT"
          title="למה BOOZT?"
          text="ארבע סיבות פשוטות לבחור בפאוץ׳ קפאין קומפקטי במקום לעצור את היום בשביל משקה."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {WHY_BENEFITS.map(([title, text]) => (
            <div key={title} className="boozt-card rounded-3xl p-6">
              <div className="mb-5 h-10 w-10 rounded-2xl bg-cyan-400/15 ring-1 ring-cyan-300/30" />
              <h3 className="text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
