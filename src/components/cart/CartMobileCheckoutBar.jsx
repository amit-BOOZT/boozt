import { formatPrice } from "../../utils/cartUtils";

export default function CartMobileCheckoutBar({ total, onCheckout }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-black/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
        <div className="text-right">
          <p className="text-xs text-slate-400">סה״כ</p>
          <p className="text-xl font-black text-cyan-200">{formatPrice(total)}</p>
        </div>
        <button
          type="button"
          onClick={onCheckout}
          className="min-h-12 flex-1 touch-manipulation rounded-full bg-cyan-400 px-6 py-3 font-black text-slate-950 transition hover:bg-cyan-200 electric-glow"
        >
          המשך לקופה
        </button>
      </div>
    </div>
  );
}
