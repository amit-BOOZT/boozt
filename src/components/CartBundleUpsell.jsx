import { useCart } from "../context/CartContext";
import { BUNDLE_PRICE, formatBundlePrice } from "../data/bundles";

export default function CartBundleUpsell() {
  const { bundleStatus } = useCart();

  if (!bundleStatus.hasLooseItems) {
    return null;
  }

  if (bundleStatus.needsTwoMore) {
    return (
      <div className="cart-bundle-upsell">
        <p className="cart-bundle-upsell-text">
          חסרים לכם עוד 2 מוצרים כדי ליהנות ממחיר באנדל של {formatBundlePrice(BUNDLE_PRICE)}
        </p>
      </div>
    );
  }

  if (bundleStatus.needsOneMore) {
    return (
      <div className="cart-bundle-upsell">
        <p className="cart-bundle-upsell-text">
          הוסיפו עוד מוצר אחד ותקבלו אוטומטית מחיר באנדל של {formatBundlePrice(BUNDLE_PRICE)}
        </p>
      </div>
    );
  }

  return null;
}
