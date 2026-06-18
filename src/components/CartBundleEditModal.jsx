import { useMemo, useState } from "react";
import { BUNDLE_SIZE } from "../data/bundles";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";

const PRODUCT_LIST = Object.values(PRODUCTS);

export default function CartBundleEditModal({ bundle, onClose }) {
  const { saveBundleComposition } = useCart();
  const [quantities, setQuantities] = useState(() => {
    const initial = {};
    PRODUCT_LIST.forEach((product) => {
      initial[product.id] = 0;
    });
    bundle.items.forEach((item) => {
      initial[item.productId] = item.quantity;
    });
    return initial;
  });

  const totalSelected = useMemo(
    () => Object.values(quantities).reduce((sum, qty) => sum + qty, 0),
    [quantities],
  );

  const updateQuantity = (productId, delta) => {
    setQuantities((current) => {
      const nextValue = Math.max(0, (current[productId] ?? 0) + delta);
      const nextTotal =
        totalSelected - (current[productId] ?? 0) + nextValue;
      if (nextTotal > BUNDLE_SIZE) return current;
      return { ...current, [productId]: nextValue };
    });
  };

  const handleSave = () => {
    if (totalSelected !== BUNDLE_SIZE) return;

    const composition = PRODUCT_LIST.filter((product) => quantities[product.id] > 0).map(
      (product) => ({
        productId: product.id,
        quantity: quantities[product.id],
      }),
    );

    saveBundleComposition(bundle.bundleId, composition);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end justify-center bg-black/70 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bundle-edit-title"
      onClick={onClose}
    >
      <div
        className="boozt-card w-full max-w-md rounded-[1.5rem] p-5 text-right sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="bundle-edit-title" className="text-xl font-black text-white">
          עריכת באנדל
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          בחרו {BUNDLE_SIZE} יחידות בסך הכל. ניתן לשלב טעמים שונים.
        </p>

        <ul className="mt-5 space-y-3">
          {PRODUCT_LIST.map((product) => (
            <li
              key={product.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 p-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-12 w-12 shrink-0 rounded-xl border border-white/10 object-cover"
                />
                <div className="min-w-0 text-right">
                  <p dir="ltr" className="truncate text-sm font-black text-white">
                    {product.name}
                  </p>
                  <p className="text-xs text-slate-400">{product.hebrewName}</p>
                </div>
              </div>

              <div className="inline-flex items-center rounded-full border border-white/10 bg-black/40">
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, -1)}
                  disabled={quantities[product.id] <= 0}
                  className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full text-base font-black text-white transition hover:bg-cyan-300/10 disabled:opacity-35"
                >
                  −
                </button>
                <span className="min-w-7 text-center text-sm font-black text-white">
                  {quantities[product.id]}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, 1)}
                  disabled={totalSelected >= BUNDLE_SIZE}
                  className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full text-base font-black text-white transition hover:bg-cyan-300/10 disabled:opacity-35"
                >
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-sm font-bold text-slate-300">
          נבחרו {totalSelected} מתוך {BUNDLE_SIZE}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleSave}
            disabled={totalSelected !== BUNDLE_SIZE}
            className="min-h-11 flex-1 touch-manipulation rounded-full bg-cyan-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-45"
          >
            שמירה
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-full border border-white/10 px-5 py-3 text-sm font-bold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.04]"
          >
            ביטול
          </button>
        </div>
      </div>
    </div>
  );
}
