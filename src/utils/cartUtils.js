import { createCartLineId } from "../data/bundles";
import { getProductById } from "../data/products";
import {
  addSingleUnitToCart,
  calculateCartPricing,
  changeCartLineQuantity,
  getCartDisplayItems,
  migrateCart,
  rebalanceCartBundles,
  removeBundleFromCart,
  removeCartLine,
  setBundleComposition,
  updateBundleLineProduct,
} from "./cartDisplay";

export const CART_STORAGE_KEY = "boozt-cart";

export const SHIPPING_PLACEHOLDER = 0;

export function normalizeCart(cart) {
  return migrateCart(cart);
}

export function removeFromCart(cart, lineId, productId = null) {
  return removeCartLine(cart, lineId, productId);
}

export function removeBundleGroup(cart, bundleGroupId, lineIds = []) {
  return removeBundleFromCart(cart, bundleGroupId, lineIds);
}

export function increaseQuantity(cart, lineId, productId = null) {
  return changeCartLineQuantity(cart, lineId, 1, productId);
}

export function decreaseQuantity(cart, lineId, productId = null) {
  return changeCartLineQuantity(cart, lineId, -1, productId);
}

export function clearCart() {
  return [];
}

export function calculateSubtotal(cart) {
  return calculateCartPricing(cart).totalPrice;
}

export function calculateTotal(cart, shipping = SHIPPING_PLACEHOLDER) {
  return calculateSubtotal(cart) + shipping;
}

export function getCartItemCount(cart) {
  return rebalanceCartBundles(cart).reduce((sum, item) => sum + item.quantity, 0);
}

export function formatPrice(amount) {
  const normalized = Number(Number(amount).toFixed(2));
  if (Number.isInteger(normalized)) {
    return `₪${normalized}`;
  }
  return `₪${normalized.toFixed(2)}`;
}

export function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return rebalanceCartBundles(migrateCart(parsed));
  } catch {
    return [];
  }
}

export function saveCartToStorage(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

export function getProductName(productId) {
  return getProductById(productId)?.hebrewName ?? "";
}

export {
  addSingleUnitToCart,
  getCartDisplayItems,
  rebalanceCartBundles,
  setBundleComposition,
  updateBundleLineProduct,
};
