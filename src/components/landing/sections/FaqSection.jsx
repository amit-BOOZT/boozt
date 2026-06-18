import SectionTitle from "../SectionTitle";

const FAQ_ITEMS = [
  ["מה זה BOOZT?", "BOOZT הוא פאוץ׳ קפאין לשימוש יומיומי, שנועד לתת חווית אנרגיה נוחה, דיסקרטית ומרעננת."],
  [
    "כמה קפאין יש בכל פאוץ׳?",
    "כרגע המוצר מוצג עם 65mg קפאין לפאוץ׳. יש להשתמש בהתאם להוראות השימוש ולא לעבור את הכמות היומית המומלצת.",
  ],
  ["האם BOOZT מכיל סוכר?", "BOOZT מוצר ללא סוכר, ושומר על בריאות הפה"],
  ["האם BOOZT מכיל ניקוטין?", "לא. BOOZT הוא מוצר קפאין ואינו מוצר ניקוטין, בכפוף לנתוני המוצר הסופיים."],
  ["איך משתמשים?", "מניחים פאוץ׳ אחד בין השפה לחניכיים לפי הוראות השימוש. אין ללעוס או לבלוע את הפאוץ׳."],
  [
    "למי המוצר לא מתאים?",
    "המוצר אינו מיועד לילדים, נשים בהריון או מניקות, אנשים הרגישים לקפאין או מי שהומלץ לו להימנע מקפאין.",
  ],
  [
    "האם אפשר להשתמש לפני אימון או נהיגה?",
    "BOOZT מיועד לשימוש יומיומי במצבים שבהם רוצים פתרון קפאין נוח. יש להשתמש באחריות ובהתאם להוראות.",
  ],
];

export default function FaqSection() {
  return (
    <section id="faq" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="FAQ" title="שאלות נפוצות" text="כל מה שחשוב לדעת לפני שמתעניינים ב-BOOZT." />
        <div className="mt-10 space-y-4">
          {FAQ_ITEMS.map(([question, answer]) => (
            <details
              key={question}
              className="boozt-card group rounded-3xl p-6 transition duration-300 open:border-cyan-300/40 open:shadow-[0_0_30px_rgba(56,189,248,0.14)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-black">
                <span>{question}</span>
                <span className="text-2xl text-cyan-300 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 leading-7 text-slate-400">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
