import OrderNowButton from "./OrderNowButton";
import { useCart } from "../context/CartContext";
import {
  BUNDLE_PRICE,
  BUNDLE_SAVINGS,
  formatBundlePrice,
  getBundlePricePerPouch,
} from "../data/bundles";
import { MIX_BUNDLE_FEATURE_CHIPS } from "../data/flavorCardContent";
import { FLAVOR_OPTIONS } from "../data/flavors";
const POUCHES_PER_UNIT = FLAVOR_OPTIONS[0]?.pouches ?? 20;

const MIX_BUNDLE_IMAGE = "/images/flavor-mix-bundle.png";

export default function FlavorMixBundleCard({ isActive = false }) {
  const { addFlavorMixBundle } = useCart();
  const perPouchPrice = getBundlePricePerPouch(POUCHES_PER_UNIT);

  return (
    <article
      dir="rtl"
      className={`flavor-product-card flavor-mix-bundle-card${isActive ? " is-active" : ""}`}
      style={{ "--flavor-accent": "#38bdf8", "--flavor-glow": "rgba(56, 189, 248, 0.38)" }}
      aria-label={`באנדל כל הטעמים — ${BUNDLE_PRICE} שקלים`}
    >
      <div className="flavor-product-card-inner">
        <span className="flavor-product-badge flavor-product-badge--mix">כל הטעמים</span>

        <div className="flavor-mix-image-stage" aria-hidden="true">
          <div className="flavor-mix-image-glow" />
          <img
            src={MIX_BUNDLE_IMAGE}
            alt="BOOZT מנטה, מסטיק ואבטיח — שלישייה משולבת"
            className="flavor-mix-bundle-image"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="flavor-product-body">
          <p dir="ltr" className="flavor-product-name-en">
            Flavor Mix Bundle
          </p>
          <h3 className="flavor-product-name">שלישייה משולבת</h3>

          <p className="flavor-product-headline">3 טעמים · קופסה אחת מכל סוג</p>
          <p className="flavor-product-subtitle">מנטה · מסטיק · אבטיח</p>

          <ul className="flavor-product-chips" aria-label="מאפייני המוצר">
            {MIX_BUNDLE_FEATURE_CHIPS.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>

        <div className="flavor-product-footer flavor-mix-bundle-footer">
          <div className="flavor-mix-bundle-highlight">
            <p className="flavor-mix-bundle-highlight-label">באנדל 3 יחידות</p>
            <p className="flavor-mix-bundle-highlight-desc">מנטה + מסטיק + אבטיח</p>
            <p className="flavor-mix-bundle-highlight-price">{formatBundlePrice(BUNDLE_PRICE)}</p>
            <p className="flavor-mix-bundle-highlight-savings">
              חוסכים {formatBundlePrice(BUNDLE_SAVINGS)} לעומת רכישה בנפרד
            </p>
          </div>

          <div className="flavor-product-price-block">
            <div className="flavor-product-price-row">
              <span className="flavor-product-price" aria-label={`מחיר ${BUNDLE_PRICE} שקלים`}>
                {formatBundlePrice(BUNDLE_PRICE)}
              </span>
              <span className="flavor-product-launch-label">מחיר באנדל</span>
            </div>
            <p className="flavor-product-unit-price">{perPouchPrice} ₪ לפאוץ&apos;</p>
          </div>

          <OrderNowButton onOrder={() => addFlavorMixBundle()} />
        </div>
      </div>
    </article>
  );
}
