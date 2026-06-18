import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/cartUtils";

export default function CartItem({ item, compact = false }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const minusDisabled = item.quantity <= 1;

  return (
    <article
      className={`boozt-card rounded-2xl text-right ${compact ? "p-3" : "p-4 sm:p-5"}`}
    >
      <div className="flex gap-3 sm:gap-4">
        <img
          src={item.image}
          alt={item.name}
          className={`shrink-0 rounded-2xl border border-white/10 bg-black object-cover ${
            compact ? "h-20 w-20" : "h-24 w-24 sm:h-28 sm:w-28"
          }`}
        />

        <div className="min-w-0 flex-1">
          <h3 dir="ltr" className={`truncate font-black text-white ${compact ? "text-base" : "text-lg"}`}>
            {item.name}
          </h3>
          <p className="mt-0.5 text-sm text-slate-400">{item.hebrewName}</p>

          {!compact && (
            <ul dir="ltr" className="mt-2 flex flex-wrap justify-end gap-1.5">
              {item.details.map((detail) => (
                <li
                  key={detail}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold text-slate-300"
                >
                  {detail}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-400">
              מחיר יחידה:{" "}
              <span className="font-bold text-white">{formatPrice(item.unitPrice)}</span>
            </p>
            <p className="text-sm font-black text-cyan-200">{formatPrice(item.price)}</p>
          </div>

          <div className="relative mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-black/40">
              <button
                type="button"
                onClick={() => decreaseQuantity(item.lineId, item.productId)}
                disabled={minusDisabled}
                aria-label={`הפחת כמות ${item.name}`}
                className="inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center rounded-full px-3 py-2 text-lg font-black text-white transition hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-35"
              >
                −
              </button>
              <span
                aria-label={`כמות ${item.name}`}
                className="min-w-8 px-2 text-center text-base font-black text-white"
              >
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => increaseQuantity(item.lineId, item.productId)}
                aria-label={`הוסף כמות ${item.name}`}
                className="inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center rounded-full px-3 py-2 text-lg font-black text-white transition hover:bg-cyan-300/10"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => removeFromCart(item.lineId, item.productId)}
              aria-label={`הסר ${item.name} מהעגלה`}
              className="touch-manipulation rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-slate-300 transition hover:border-red-400/40 hover:bg-red-400/10 hover:text-red-200"
            >
              הסר
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
