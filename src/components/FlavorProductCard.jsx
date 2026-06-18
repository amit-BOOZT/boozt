import { useState } from "react";
import OrderNowButton from "./OrderNowButton";
import { useCart } from "../context/CartContext";
import {
  BUNDLE_OPTION_META,
  BUNDLE_OPTIONS,
  BUNDLE_PRICE,
  BUNDLE_SAVINGS,
  UNIT_PRICE,
  formatBundlePrice,
  getBundlePricePerPouch,
} from "../data/bundles";
import { SINGLE_FLAVOR_FEATURE_CHIPS } from "../data/flavorCardContent";
import { getPricePerPouch } from "../data/flavors";

export default function FlavorProductCard({ flavor, isActive = false }) {
  const { addWithBundleOption } = useCart();
  const [selectedOption, setSelectedOption] = useState(BUNDLE_OPTIONS.SINGLE);

  const unitPrice = getPricePerPouch(flavor.price, flavor.pouches);
  const isTripleSelected = selectedOption === BUNDLE_OPTIONS.TRIPLE_SAME;
  const displayPrice = isTripleSelected ? BUNDLE_PRICE : UNIT_PRICE;
  const displayUnitLabel = isTripleSelected
    ? `${getBundlePricePerPouch(flavor.pouches)} ₪ לפאוץ'`
    : `${unitPrice} ₪ לפאוץ'`;

  const handleOptionSelect = (optionId) => {
    setSelectedOption(optionId);
  };

  const handleUpsellClick = () => {
    setSelectedOption(BUNDLE_OPTIONS.TRIPLE_SAME);
  };

  const handleOrder = () => {
    if (isTripleSelected) {
      addWithBundleOption(flavor.id, BUNDLE_OPTIONS.TRIPLE_SAME, 1);
      return;
    }

    addWithBundleOption(flavor.id, BUNDLE_OPTIONS.SINGLE, 1);
  };

  return (
    <article
      dir="rtl"
      className={`flavor-product-card${isActive ? " is-active" : ""}`}
      style={{ "--flavor-accent": flavor.accent, "--flavor-glow": flavor.glow }}
      aria-label={`${flavor.hebrew} — ${displayPrice} שקלים`}
    >
      <div className="flavor-product-card-inner">
        {flavor.badge ? (
          <span className={`flavor-product-badge flavor-product-badge--${flavor.badgeKey}`}>
            {flavor.badge}
          </span>
        ) : null}

        <div className="flavor-product-image-stage">
          <div className="flavor-product-glow" aria-hidden="true" />
          <img
            src={flavor.image}
            alt={`BOOZT ${flavor.hebrew}`}
            className="flavor-product-image"
            loading={isActive ? "eager" : "lazy"}
            decoding="async"
          />
        </div>

        <div className="flavor-product-body">
          <p dir="ltr" className="flavor-product-name-en">
            {flavor.name}
          </p>
          <h3 className="flavor-product-name">{flavor.hebrew}</h3>

          <p className="flavor-product-headline">65mg קפאין לפאוץ&apos;</p>
          <p className="flavor-product-subtitle">אנרגיה • פוקוס • רעננות</p>

          <ul className="flavor-product-chips" aria-label="מאפייני המוצר">
            {SINGLE_FLAVOR_FEATURE_CHIPS.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>

        <div className="flavor-product-footer">
          <div className="flavor-product-footer-overlay">
            <button type="button" className="flavor-bundle-upsell" onClick={handleUpsellClick}>
              קבלו 3 יחידות ב־{formatBundlePrice(BUNDLE_PRICE)} וחסכו {formatBundlePrice(BUNDLE_SAVINGS)}
            </button>
          </div>

          <fieldset className="flavor-product-bundle-options">
            <legend className="sr-only">בחרו אפשרות רכישה</legend>
            {BUNDLE_OPTION_META.map((option) => {
              const isSelected = selectedOption === option.id;

              return (
                <label
                  key={option.id}
                  className={`flavor-bundle-option${isSelected ? " is-selected" : ""}`}
                >
                  <input
                    type="radio"
                    name={`bundle-${flavor.id}`}
                    value={option.id}
                    checked={isSelected}
                    onChange={() => handleOptionSelect(option.id)}
                    className="sr-only"
                  />
                  <span className="flavor-bundle-option-content">
                    <span className="flavor-bundle-option-top">
                      <span className="flavor-bundle-option-label">{option.label}</span>
                    </span>
                    <span className="flavor-bundle-option-desc">{option.description}</span>
                    <span className="flavor-bundle-option-price">
                      {option.id === BUNDLE_OPTIONS.SINGLE
                        ? formatBundlePrice(UNIT_PRICE)
                        : formatBundlePrice(BUNDLE_PRICE)}
                    </span>
                  </span>
                </label>
              );
            })}
          </fieldset>

          <div className="flavor-product-price-block">
            <div className="flavor-product-price-row">
              <span className="flavor-product-price" aria-label={`מחיר ${displayPrice} שקלים`}>
                {formatBundlePrice(displayPrice)}
              </span>
              <span className="flavor-product-launch-label">
                {isTripleSelected ? "מחיר באנדל" : "מחיר השקה"}
              </span>
            </div>
            <p className="flavor-product-unit-price">{displayUnitLabel}</p>
          </div>

          <OrderNowButton onOrder={handleOrder} />
        </div>
      </div>
    </article>
  );
}
