import { Link } from "react-router-dom";

export default function CartEmptyState() {
  return (
    <div className="boozt-card mx-auto mt-10 max-w-lg rounded-[2rem] p-10">
      <h2 className="text-2xl font-black text-white">העגלה שלך ריקה</h2>
      <p className="mt-3 leading-7 text-slate-400">נראה שעוד לא הוספת מוצרים לעגלה.</p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-full bg-cyan-400 px-8 py-4 font-black text-slate-950 transition hover:bg-cyan-200 electric-glow"
      >
        המשך בקניות
      </Link>
    </div>
  );
}
