import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/cartUtils";

export default function CartSummary({ compact = false }) {
  const { subtotal, shipping, total, discountAmount } = useCart();

  return (
    <div className={`rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.06] ${compact ? "p-4" : "p-6"}`}>
      <div className="space-y-3 text-sm">
        {discountAmount > 0 ? (
          <div className="flex items-center justify-between text-emerald-300">
            <span>חיסכון באנדל</span>
            <span className="font-bold">-{formatPrice(discountAmount)}</span>
          </div>
        ) : null}
        <div className="flex items-center justify-between text-slate-300">
          <span>סכום ביניים</span>
          <span className="font-bold text-white">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-slate-300">
          <span>משלוח</span>
          <span className="font-bold text-white">
            {shipping === 0 ? "יחושב בקופה" : formatPrice(shipping)}
          </span>
        </div>
        <div className="premium-divider my-2" />
        <div className={`flex items-center justify-between ${compact ? "text-lg" : "text-2xl"} font-black text-white`}>
          <span>סה״כ</span>
          <span className="text-cyan-200">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}
