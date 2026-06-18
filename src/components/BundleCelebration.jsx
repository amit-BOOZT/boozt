import { useCart } from "../context/CartContext";
import { BUNDLE_PRICE, formatBundlePrice } from "../data/bundles";

export default function BundleCelebration() {
  const { celebration } = useCart();

  if (!celebration) return null;

  return (
    <div className="bundle-celebration" role="status" aria-live="polite">
      <div className="bundle-celebration-card">
        <p className="bundle-celebration-title">{celebration.title}</p>
        <div className="bundle-celebration-rows">
          <div className="bundle-celebration-row">
            <span>מחיר רגיל:</span>
            <span>{formatBundlePrice(celebration.regularPrice)}</span>
          </div>
          <div className="bundle-celebration-row bundle-celebration-row--highlight">
            <span>מחיר באנדל:</span>
            <span>{formatBundlePrice(celebration.bundlePrice)}</span>
          </div>
          <div className="bundle-celebration-row bundle-celebration-row--savings">
            <span>חיסכון:</span>
            <span>{formatBundlePrice(celebration.savings)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
