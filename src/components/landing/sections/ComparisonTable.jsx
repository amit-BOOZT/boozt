import { LANDING_IMAGES } from "../../../data/landingAssets";
import SectionTitle from "../SectionTitle";

const PRICE_ROW = {
  feature: 'מחיר ל100 מ"ג קפאין',
  boozt: '3.5 ש"ח',
  coffee: '14 ש"ח',
  energyDrink: '12 ש"ח',
};

const COMPARISON_ROWS = [
  ["נוח בכיס", true, false, false],
  ["ללא סוכר", true, true, false],
  ["ללא נפילת אנרגיה", true, false, false],
  ["זמין באופן מיידי", true, false, false],
  ["כמות קפאין מבוקרת", true, false, true],
  ["מגן על שיניים בריאות", true, false, false],
  ["ריח פה רענן", true, false, false],
];

function ComparisonIcon({ value }) {
  return (
    <span
      className={
        value
          ? "inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400 text-lg font-black text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.45)]"
          : "inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-lg font-black text-slate-500"
      }
    >
      {value ? "✓" : "×"}
    </span>
  );
}

export default function ComparisonTable() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Comparison"
          title="BOOZT מול קפה ומשקאות אנרגיה"
          text="השוואה פשוטה שמראה איפה BOOZT נותן יתרון בשימוש יומיומי ונייד."
        />
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950/70 shadow-[0_0_44px_rgba(56,189,248,0.10)]">
          <div>
            <table className="w-full table-fixed border-collapse text-center text-[11px] sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-sm text-slate-300">
                  <th className="w-[38%] p-2 text-center sm:p-5">מאפיין</th>
                  <th className="w-[20%] bg-cyan-400/10 p-2 text-center align-middle ring-1 ring-inset ring-cyan-300/20 sm:p-5">
                    <div className="flex w-full items-center justify-center">
                      <img
                        src={LANDING_IMAGES.logoTransparent}
                        alt="BOOZT"
                        className="comparison-table-logo h-6 w-auto max-w-[76px] object-contain sm:h-8 sm:max-w-[96px]"
                      />
                    </div>
                  </th>
                  <th className="w-[18%] p-2 sm:p-5">קפה</th>
                  <th className="w-[24%] p-2 sm:p-5">משקה אנרגיה</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="break-words p-2 text-center text-[11px] font-bold leading-5 text-white sm:p-5 sm:text-base">
                    {PRICE_ROW.feature}
                  </td>
                  <td className="bg-cyan-400/[0.07] p-2 ring-1 ring-inset ring-cyan-300/10 sm:p-5">
                    <span className="text-base font-black leading-none text-cyan-100 drop-shadow-[0_0_16px_rgba(56,189,248,0.45)] sm:text-4xl">
                      {PRICE_ROW.boozt}
                    </span>
                  </td>
                  <td className="p-2 text-[11px] font-bold leading-5 text-slate-300 sm:p-5 sm:text-base">
                    {PRICE_ROW.coffee}
                  </td>
                  <td className="p-2 text-[11px] font-bold leading-5 text-slate-300 sm:p-5 sm:text-base">
                    {PRICE_ROW.energyDrink}
                  </td>
                </tr>
                {COMPARISON_ROWS.map(([feature, boozt, coffee, energyDrink]) => (
                  <tr key={feature} className="border-b border-white/5 last:border-0">
                    <td className="break-words p-2 text-center text-[11px] font-bold leading-5 text-white sm:p-5 sm:text-base">
                      {feature}
                    </td>
                    <td className="bg-cyan-400/[0.07] p-2 ring-1 ring-inset ring-cyan-300/10 sm:p-5">
                      <ComparisonIcon value={boozt} />
                    </td>
                    <td className="p-2 sm:p-5">
                      <ComparisonIcon value={coffee} />
                    </td>
                    <td className="p-2 sm:p-5">
                      <ComparisonIcon value={energyDrink} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
