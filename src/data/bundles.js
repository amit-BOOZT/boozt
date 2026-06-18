import { FLAVOR_TO_PRODUCT_ID } from "./products";

export const UNIT_PRICE = 35;
export const BUNDLE_PRICE = 79.9;
export const BUNDLE_SIZE = 3;
export const REGULAR_BUNDLE_TOTAL = UNIT_PRICE * BUNDLE_SIZE;
export const BUNDLE_SAVINGS = Number((REGULAR_BUNDLE_TOTAL - BUNDLE_PRICE).toFixed(2));
export const BUNDLE_SAVINGS_PERCENT = Math.round((BUNDLE_SAVINGS / REGULAR_BUNDLE_TOTAL) * 100);

export const BUNDLE_OPTIONS = {
  FLAVOR_MIX: "flavor-mix",
  TRIPLE_SAME: "triple-same",
  CART_BUNDLE: "cart-bundle",
  SINGLE: "single",
};

export const BUNDLE_OPTION_META = [
  {
    id: BUNDLE_OPTIONS.SINGLE,
    label: "יחידה אחת",
    description: "טעם אחד · גמישות מלאה",
  },
  {
    id: BUNDLE_OPTIONS.TRIPLE_SAME,
    label: "שלישייה מאותו טעם",
    description: "3 יחידות · אותו טעם",
  },
];

export function formatBundlePrice(amount) {
  const normalized = Number(amount);
  if (Number.isInteger(normalized)) {
    return `₪${normalized}`;
  }
  return `₪${normalized.toFixed(2)}`;
}

export function getBundlePricePerPouch(pouchesPerUnit) {
  const totalPouches = BUNDLE_SIZE * pouchesPerUnit;
  return (BUNDLE_PRICE / totalPouches).toFixed(1);
}

export function getAllProductIds() {
  return Object.values(FLAVOR_TO_PRODUCT_ID);
}

export function createBundleGroupId() {
  return `bundle-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createCartLineId() {
  return `line-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
