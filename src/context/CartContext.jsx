import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { BUNDLE_OPTIONS } from "../data/bundles";
import { FLAVOR_TO_PRODUCT_ID } from "../data/products";
import {
  addSingleUnitToCart,
  countNewBundles,
  getCartBundleStatus,
  buildTripleSameCartItem,
  buildFlavorMixCartItems,
  rebalanceCartBundles,
} from "../utils/cartDisplay";
import {
  calculateSubtotal,
  calculateTotal,
  clearCart as clearCartUtil,
  decreaseQuantity as decreaseQuantityUtil,
  getCartDisplayItems,
  increaseQuantity as increaseQuantityUtil,
  loadCartFromStorage,
  removeFromCart as removeFromCartUtil,
  removeBundleGroup as removeBundleGroupUtil,
  saveCartToStorage,
  setBundleComposition,
  updateBundleLineProduct,
  SHIPPING_PLACEHOLDER,
} from "../utils/cartUtils";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => loadCartFromStorage());
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    document.body.style.overflow = "";
    document.documentElement.classList.remove("cart-drawer-open");
    setCart((current) => rebalanceCartBundles(current));
  }, []);

  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(""), 2800);
  }, []);

  const commitCart = useCallback((updater) => {
    setCart((current) => {
      const next = typeof updater === "function" ? updater(current) : updater;
      return rebalanceCartBundles(next);
    });
  }, []);

  const addToCart = useCallback(
    (productId, quantity = 1) => {
      commitCart((current) => {
        const before = current;
        let next = current;
        for (let step = 0; step < quantity; step += 1) {
          next = addSingleUnitToCart(next, productId);
        }
        if (countNewBundles(before, next) > 0) {
          showToast("הופעל מחיר באנדל");
        } else {
          showToast("המוצר נוסף לעגלה");
        }
        return next;
      });
    },
    [commitCart, showToast],
  );

  const addWithBundleOption = useCallback(
    (flavorId, bundleOption, quantity = 1) => {
      const productId = FLAVOR_TO_PRODUCT_ID[flavorId];
      if (!productId) return;

      if (bundleOption === BUNDLE_OPTIONS.SINGLE) {
        commitCart((current) => {
          const before = current;
          let next = current;
          for (let step = 0; step < quantity; step += 1) {
            next = addSingleUnitToCart(next, productId);
          }
          if (countNewBundles(before, next) > 0) {
            showToast("הופעל מחיר באנדל");
          } else {
            showToast("המוצר נוסף לעגלה");
          }
          return next;
        });
        return;
      }

      if (bundleOption === BUNDLE_OPTIONS.TRIPLE_SAME) {
        commitCart((current) => {
          let next = current;
          for (let step = 0; step < quantity; step += 1) {
            next = [...next, buildTripleSameCartItem(productId)];
          }
          return next;
        });
        showToast("הבאנדל נוסף לעגלה");
      }
    },
    [commitCart, showToast],
  );

  const addFlavorMixBundle = useCallback(
    (quantity = 1) => {
      commitCart((current) => {
        let next = current;
        for (let step = 0; step < quantity; step += 1) {
          next = [...next, ...buildFlavorMixCartItems()];
        }
        return next;
      });
      showToast("הבאנדל נוסף לעגלה");
    },
    [commitCart, showToast],
  );

  const removeFromCart = useCallback(
    (lineId, productId = null) => {
      commitCart((current) => removeFromCartUtil(current, lineId, productId));
    },
    [commitCart],
  );

  const removeBundle = useCallback(
    (bundleGroupId, lineIds = []) => {
      commitCart((current) => removeBundleGroupUtil(current, bundleGroupId, lineIds));
    },
    [commitCart],
  );

  const increaseQuantity = useCallback(
    (lineId, productId = null) => {
      commitCart((current) => {
        const before = current;
        const next = increaseQuantityUtil(current, lineId, productId);
        if (countNewBundles(before, next) > 0) {
          showToast("הופעל מחיר באנדל");
        }
        return next;
      });
    },
    [commitCart, showToast],
  );

  const decreaseQuantity = useCallback(
    (lineId, productId = null) => {
      commitCart((current) => decreaseQuantityUtil(current, lineId, productId));
    },
    [commitCart],
  );

  const changeBundleItemQuantity = useCallback(
    (bundleGroupId, lineId, delta) => {
      commitCart((current) => {
        const before = current;
        const next =
          delta > 0
            ? increaseQuantityUtil(current, lineId)
            : decreaseQuantityUtil(current, lineId);
        if (countNewBundles(before, next) > 0) {
          showToast("הופעל מחיר באנדל");
        }
        return next;
      });
    },
    [commitCart, showToast],
  );

  const replaceBundleItemProduct = useCallback(
    (bundleGroupId, lineId, productId) => {
      commitCart((current) => updateBundleLineProduct(current, bundleGroupId, lineId, productId));
    },
    [commitCart],
  );

  const saveBundleComposition = useCallback(
    (bundleGroupId, composition) => {
      commitCart((current) => setBundleComposition(current, bundleGroupId, composition));
    },
    [commitCart],
  );

  const clearCart = useCallback(() => {
    commitCart(() => clearCartUtil());
  }, [commitCart]);

  const cartDisplay = useMemo(() => getCartDisplayItems(cart, { alreadyBalanced: true }), [cart]);
  const bundleStatus = useMemo(() => getCartBundleStatus(cart), [cart]);

  const value = useMemo(
    () => ({
      cart,
      cartDisplay,
      cartItems: cartDisplay.displayItems,
      itemCount: cartDisplay.balancedCart.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: calculateSubtotal(cart),
      discountAmount: cartDisplay.discountAmount,
      shipping: SHIPPING_PLACEHOLDER,
      total: calculateTotal(cart, SHIPPING_PLACEHOLDER),
      toastMessage,
      bundleStatus,
      addToCart,
      addWithBundleOption,
      addFlavorMixBundle,
      removeFromCart,
      removeBundle,
      increaseQuantity,
      decreaseQuantity,
      changeBundleItemQuantity,
      replaceBundleItemProduct,
      saveBundleComposition,
      clearCart,
    }),
    [
      cart,
      cartDisplay,
      toastMessage,
      bundleStatus,
      addToCart,
      addWithBundleOption,
      addFlavorMixBundle,
      removeFromCart,
      removeBundle,
      increaseQuantity,
      decreaseQuantity,
      changeBundleItemQuantity,
      replaceBundleItemProduct,
      saveBundleComposition,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
