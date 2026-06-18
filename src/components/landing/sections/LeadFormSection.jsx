export default function LeadFormSection({ onSubmit, submitted }) {
  return (
    <section id="lead" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <p dir="ltr" className="text-center text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
          Become a Partner
        </p>
        <h2 className="mt-4 text-3xl font-black leading-snug sm:text-4xl">רוצים להיות שותפים שלנו ולהפיץ את הבשורה?</h2>
        <form id="lead-form" onSubmit={onSubmit} className="boozt-card mt-8 rounded-[2rem] p-7 sm:p-10">
          <h3 className="text-2xl font-black">השאירו פרטים ונחזור אליכם</h3>
          <label className="mt-6 block text-sm font-bold text-slate-300">
            שם מלא
            <input
              required
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-center text-white outline-none transition focus:border-cyan-300"
            />
          </label>
          <label className="mt-4 block text-sm font-bold text-slate-300">
            טלפון
            <input
              required
              type="tel"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-center text-white outline-none transition focus:border-cyan-300"
            />
          </label>
          <label className="mt-4 block text-sm font-bold text-slate-300">
            אימייל
            <input
              required
              type="email"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-center text-white outline-none transition focus:border-cyan-300"
            />
          </label>
          <label className="mt-4 block text-sm font-bold text-slate-300">
            שם חברה
            <input
              required
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-center text-white outline-none transition focus:border-cyan-300"
            />
          </label>
          <button type="submit" className="mt-6 w-full rounded-full bg-white px-7 py-4 font-black text-slate-950 transition hover:bg-cyan-200">
            השאר פרטים
          </button>
          {submitted ? (
            <p className="mt-5 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4 text-sm font-bold leading-6 text-cyan-100">
              תודה! קיבלנו את הפרטים ונחזור אליך בקרוב.
            </p>
          ) : null}
          <p className="mt-4 text-xs leading-6 text-slate-500">
            כרגע הטופס לא מחובר לשרת ולא שומר מידע. זו הכנה בלבד לשלב הבא.
          </p>
        </form>
      </div>
    </section>
  );
}
