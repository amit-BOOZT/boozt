import { useState } from "react";
import { useCart } from "../context/CartContext";
import { formatBundlePrice } from "../data/bundles";
import CartBundleEditModal from "./CartBundleEditModal";

export default function CartBundleCard({ bundle, compact = false }) {
  const { removeBundle, changeBundleItemQuantity } = useCart();
  const [isEditing, setIsEditing] = useState(false);

  return (
    <>
      <article
        className={`boozt-card rounded-2xl text-right ${compact ? "p-3" : "p-4 sm:p-5"}`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1 text-right">
            <h3 className={`font-black text-white ${compact ? "text-base" : "text-lg"}`}>
              {bundle.title}
            </h3>
            {bundle.isSameFlavor ? (
              <p className="mt-1 inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-2.5 py-1 text-[11px] font-bold text-cyan-100">
                שלישייה מאותו טעם
              </p>
            ) : (
              <p className="mt-1 inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-2.5 py-1 text-[11px] font-bold text-cyan-100">
                שלישייה משולבת
              </p>
            )}
          </div>
          <p className="text-lg font-black text-cyan-200 sm:text-xl">
            {formatBundlePrice(bundle.price)}
          </p>
        </div>

        <ul className="mt-4 space-y-3 border-t border-white/10 pt-4">
          {bundle.items.map((item) => (
            <li key={item.lineId} className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 shrink-0 rounded-xl border border-white/10 bg-black object-cover sm:h-16 sm:w-16"
                />
                <div className="min-w-0 text-right">
                  <p dir="ltr" className="truncate text-sm font-black text-white sm:text-base">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-400 sm:text-sm">{item.hebrewName}</p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-2 sm:flex-row sm:items-center">
                <div className="inline-flex items-center rounded-full border border-white/10 bg-black/40">
                  <button
                    type="button"
                    onClick={() => changeBundleItemQuantity(bundle.bundleId, item.lineId, -1)}
                    aria-label={`הפחת כמות ${item.name}`}
                    className="inline-flex min-h-10 min-w-10 touch-manipulation items-center justify-center rounded-full px-2.5 text-base font-black text-white transition hover:bg-cyan-300/10"
                  >
                    −
                  </button>
                  <span className="min-w-7 px-1 text-center text-sm font-black text-white">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => changeBundleItemQuantity(bundle.bundleId, item.lineId, 1)}
                    aria-label={`הוסף כמות ${item.name}`}
                    className="inline-flex min-h-10 min-w-10 touch-manipulation items-center justify-center rounded-full px-2.5 text-base font-black text-white transition hover:bg-cyan-300/10"
                  >
                    +
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="touch-manipulation rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-100"
          >
            עריכה
          </button>
          <button
            type="button"
            onClick={() => removeBundle(bundle.bundleId, bundle.lineIds)}
            aria-label="הסר באנדל מהעגלה"
            className="touch-manipulation rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-slate-300 transition hover:border-red-400/40 hover:bg-red-400/10 hover:text-red-200"
          >
            הסר
          </button>
        </div>
      </article>

      {isEditing ? (
        <CartBundleEditModal
          bundle={bundle}
          onClose={() => setIsEditing(false)}
        />
      ) : null}
    </>
  );
}
