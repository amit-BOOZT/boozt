import { Link } from "react-router-dom";
import CartSummary from "../CartSummary";

export default function CartDesktopSidebar({ onCheckout }) {
  return (
    <div className="lg:sticky lg:top-28">
      <CartSummary />
      <div className="mt-4 space-y-3">
        <button
          type="button"
          onClick={onCheckout}
          className="w-full rounded-full bg-cyan-400 px-8 py-4 font-black text-slate-950 transition hover:bg-cyan-200 electric-glow"
        >
          המשך לקופה
        </button>
        <Link
          to="/"
          className="inline-flex w-full justify-center rounded-full border border-white/15 bg-white/[0.03] px-8 py-4 font-bold text-white transition hover:border-cyan-300/70 hover:bg-cyan-300/10"
        >
          המשך בקניות
        </Link>
      </div>
    </div>
  );
}
