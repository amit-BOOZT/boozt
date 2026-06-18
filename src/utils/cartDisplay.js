import {
  BUNDLE_PRICE,
  BUNDLE_SIZE,
  createBundleGroupId,
  createCartLineId,
  UNIT_PRICE,
} from "../data/bundles";
import { getProductById } from "../data/products";

function createStableAutoBundleGroupId(lines) {
  const signature = lines
    .map((line) => `${line.id}:${line.quantity}:${line.lineId}`)
    .sort()
    .join("|");
  return `auto-${signature}`;
}

function stripBundleGroupId(line) {
  const { bundleGroupId, bundleType, isBundlePart, ...rest } = line;
  return rest;
}

function createStableLegacyLineId(item, index = 0) {
  return `legacy-${item.id}-${index}`;
}

export function migrateCartLine(item, index = 0) {
  const base = {
    lineId: item.lineId ?? createStableLegacyLineId(item, index),
    id: item.id,
    quantity: item.quantity,
  };

  if (item.bundleType === "triple-same") {
    return {
      ...base,
      bundleGroupId: item.bundleGroupId ?? createBundleGroupId(),
    };
  }

  if (
    item.bundleGroupId &&
    (item.bundleType === "cart-bundle" ||
      item.bundleType === "flavor-mix" ||
      item.bundleType === "mixed")
  ) {
    return { ...base, bundleGroupId: item.bundleGroupId };
  }

  return base;
}

export function migrateCart(cart) {
  return cart
    .filter((item) => item?.id && item.quantity > 0)
    .map((item, index) => migrateCartLine(item, index));
}

function consolidateLooseLines(lines) {
  const merged = new Map();

  lines.forEach((line) => {
    const existing = merged.get(line.id);
    if (existing) {
      existing.quantity += line.quantity;
      return;
    }
    merged.set(line.id, { ...line, bundleGroupId: undefined });
  });

  return Array.from(merged.values());
}

function sumLineQuantity(lines) {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

function extractUnitsFromLines(lines, unitsNeeded, bundleGroupId) {
  const bundleItems = [];
  const remaining = [];
  let needed = unitsNeeded;

  for (const line of lines) {
    if (needed <= 0) {
      remaining.push(stripBundleGroupId(line));
      continue;
    }

    if (line.quantity <= needed) {
      bundleItems.push({
        ...line,
        bundleGroupId,
      });
      needed -= line.quantity;
      continue;
    }

    bundleItems.push({
      ...line,
      lineId: createCartLineId(),
      quantity: needed,
      bundleGroupId,
    });
    remaining.push({
      ...line,
      quantity: line.quantity - needed,
    });
    needed = 0;
  }

  return { bundleItems, remaining, unitsTaken: unitsNeeded - needed };
}

function normalizeExistingGroups(cart) {
  const groups = new Map();
  const loose = [];

  cart.forEach((line) => {
    if (line.bundleGroupId) {
      const bucket = groups.get(line.bundleGroupId) ?? [];
      bucket.push(line);
      groups.set(line.bundleGroupId, bucket);
      return;
    }
    loose.push(line);
  });

  const bundled = [];
  groups.forEach((lines) => {
    const total = sumLineQuantity(lines);

    if (total === BUNDLE_SIZE) {
      bundled.push(...lines);
      return;
    }

    if (total > BUNDLE_SIZE) {
      const groupId = lines[0].bundleGroupId ?? createBundleGroupId();
      const { bundleItems, remaining } = extractUnitsFromLines(lines, BUNDLE_SIZE, groupId);
      bundled.push(...bundleItems);
      loose.push(...remaining.map(stripBundleGroupId));
      return;
    }

    loose.push(...lines.map(stripBundleGroupId));
  });

  return { bundled, loose: consolidateLooseLines(loose) };
}

export function rebalanceCartBundles(cart) {
  const migrated = migrateCart(cart);
  const { bundled, loose } = normalizeExistingGroups(migrated);
  const result = [...bundled];
  let pool = [...loose];

  while (sumLineQuantity(pool) >= BUNDLE_SIZE) {
    const { bundleItems, remaining } = extractUnitsFromLines(pool, BUNDLE_SIZE, null);
    if (bundleItems.length === 0) break;
    const bundleGroupId = createStableAutoBundleGroupId(bundleItems);
    result.push(
      ...bundleItems.map((item) => ({
        ...item,
        bundleGroupId,
      })),
    );
    pool = consolidateLooseLines(remaining);
  }

  result.push(...pool);
  return result;
}

export function getCartUnitCount(cart) {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function getLooseUnitCount(cart) {
  return cart
    .filter((item) => !item.bundleGroupId)
    .reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateCartPricing(cart) {
  const balanced = rebalanceCartBundles(cart);
  const bundleGroups = new Set(
    balanced.filter((line) => line.bundleGroupId).map((line) => line.bundleGroupId),
  );
  const bundleCount = bundleGroups.size;
  const looseUnits = getLooseUnitCount(balanced);
  const unitCount = getCartUnitCount(balanced);
  const regularTotal = unitCount * UNIT_PRICE;
  const totalPrice = bundleCount * BUNDLE_PRICE + looseUnits * UNIT_PRICE;
  const discountAmount = Number((regularTotal - totalPrice).toFixed(2));

  return {
    balancedCart: balanced,
    bundleCount,
    looseUnits,
    unitCount,
    regularTotal,
    totalPrice: Number(totalPrice.toFixed(2)),
    discountAmount: Math.max(0, discountAmount),
  };
}

function hydrateBundleItem(line) {
  const product = getProductById(line.id);
  if (!product) return null;

  return {
    lineId: line.lineId,
    productId: line.id,
    name: product.name,
    hebrewName: product.hebrewName,
    quantity: line.quantity,
    image: product.image,
    details: product.details,
  };
}

function buildBundleDisplay(bundleId, lines) {
  const items = lines.map(hydrateBundleItem).filter(Boolean);
  if (items.length === 0) return null;

  const isSameFlavor = items.length === 1 && items[0].quantity === BUNDLE_SIZE;

  return {
    type: "bundle",
    bundleId,
    title: "באנדל 3 יחידות",
    price: BUNDLE_PRICE,
    isSameFlavor,
    items,
    lineIds: lines.map((line) => line.lineId),
  };
}

function buildSingleDisplay(line) {
  const product = getProductById(line.id);
  if (!product) return null;

  return {
    type: "single",
    lineId: line.lineId,
    productId: line.id,
    name: product.name,
    hebrewName: product.hebrewName,
    quantity: line.quantity,
    price: product.price * line.quantity,
    unitPrice: product.price,
    image: product.image,
    details: product.details,
  };
}

export function getCartDisplayItems(cart, options = {}) {
  const alreadyBalanced = Boolean(options.alreadyBalanced);
  const balancedCart = alreadyBalanced ? cart : rebalanceCartBundles(cart);
  const bundleGroups = new Set(
    balancedCart.filter((line) => line.bundleGroupId).map((line) => line.bundleGroupId),
  );
  const bundleCount = bundleGroups.size;
  const looseUnits = balancedCart
    .filter((item) => !item.bundleGroupId)
    .reduce((sum, item) => sum + item.quantity, 0);
  const unitCount = balancedCart.reduce((sum, item) => sum + item.quantity, 0);
  const regularTotal = unitCount * UNIT_PRICE;
  const totalPrice = Number((bundleCount * BUNDLE_PRICE + looseUnits * UNIT_PRICE).toFixed(2));
  const discountAmount = Math.max(0, Number((regularTotal - totalPrice).toFixed(2)));
  const bundles = [];
  const singleItems = [];
  const groups = new Map();

  balancedCart.forEach((line) => {
    if (line.bundleGroupId) {
      const bucket = groups.get(line.bundleGroupId) ?? [];
      bucket.push(line);
      groups.set(line.bundleGroupId, bucket);
      return;
    }

    const single = buildSingleDisplay(line);
    if (single) singleItems.push(single);
  });

  groups.forEach((lines, bundleId) => {
    const bundle = buildBundleDisplay(bundleId, lines);
    if (bundle) bundles.push(bundle);
  });

  return {
    bundles,
    singleItems,
    displayItems: [...bundles, ...singleItems],
    totalPrice,
    discountAmount,
    bundleCount,
    balancedCart,
  };
}

export function getCartBundleStatus(cart) {
  const looseUnits = getLooseUnitCount(rebalanceCartBundles(cart));
  const remainder = looseUnits % BUNDLE_SIZE;

  return {
    looseUnits,
    needsTwoMore: remainder === 1,
    needsOneMore: remainder === 2,
    hasLooseItems: looseUnits > 0,
  };
}

export function countNewBundles(beforeCart, afterCart) {
  const before = calculateCartPricing(beforeCart).bundleCount;
  const after = calculateCartPricing(afterCart).bundleCount;
  return Math.max(0, after - before);
}

export function buildTripleSameCartItem(productId) {
  return {
    lineId: createCartLineId(),
    id: productId,
    quantity: BUNDLE_SIZE,
    bundleGroupId: createBundleGroupId(),
  };
}

export function buildFlavorMixCartItems() {
  const bundleGroupId = createBundleGroupId();

  return [
    { lineId: createCartLineId(), id: "boozt-mint", quantity: 1, bundleGroupId },
    { lineId: createCartLineId(), id: "boozt-bubblegum", quantity: 1, bundleGroupId },
    { lineId: createCartLineId(), id: "boozt-watermelon", quantity: 1, bundleGroupId },
  ];
}

export function addSingleUnitToCart(cart, productId) {
  const balanced = rebalanceCartBundles(cart);
  const existing = balanced.find((item) => item.id === productId && !item.bundleGroupId);

  if (existing) {
    return rebalanceCartBundles(
      balanced.map((item) =>
        item.lineId === existing.lineId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  return rebalanceCartBundles([
    ...balanced,
    { lineId: createCartLineId(), id: productId, quantity: 1 },
  ]);
}

function findLooseLine(cart, lineId, productId) {
  if (lineId) {
    const byLineId = cart.find((item) => item.lineId === lineId && !item.bundleGroupId);
    if (byLineId) return byLineId;
  }

  if (productId) {
    return cart.find((item) => item.id === productId && !item.bundleGroupId) ?? null;
  }

  return null;
}

function findCartLine(cart, lineId, productId) {
  if (lineId) {
    const byLineId = cart.find((item) => item.lineId === lineId);
    if (byLineId) return byLineId;
  }

  return findLooseLine(cart, null, productId);
}

export function removeCartLine(cart, lineId, productId = null) {
  const balanced = rebalanceCartBundles(cart);
  const target = findLooseLine(balanced, lineId, productId);
  if (!target) return balanced;

  return rebalanceCartBundles(balanced.filter((item) => item.lineId !== target.lineId));
}

export function removeBundleFromCart(cart, bundleGroupId, lineIds = []) {
  const balanced = rebalanceCartBundles(cart);

  if (lineIds.length > 0) {
    const idSet = new Set(lineIds);
    return rebalanceCartBundles(balanced.filter((item) => !idSet.has(item.lineId)));
  }

  if (!bundleGroupId) return balanced;

  return rebalanceCartBundles(
    balanced.filter((item) => item.bundleGroupId !== bundleGroupId),
  );
}

export function changeCartLineQuantity(cart, lineId, delta, productId = null) {
  const balanced = rebalanceCartBundles(cart);
  const target = findCartLine(balanced, lineId, productId);
  if (!target) return balanced;
  const resolvedLineId = target.lineId;

  if (delta > 0) {
    return rebalanceCartBundles(
      balanced.map((item) =>
        item.lineId === resolvedLineId
          ? { ...item, quantity: item.quantity + delta }
          : item,
      ),
    );
  }

  const nextQuantity = target.quantity + delta;
  if (nextQuantity <= 0) {
    return rebalanceCartBundles(balanced.filter((item) => item.lineId !== resolvedLineId));
  }

  return rebalanceCartBundles(
    balanced.map((item) =>
      item.lineId === resolvedLineId ? { ...item, quantity: nextQuantity } : item,
    ),
  );
}

export function updateBundleLineProduct(cart, bundleGroupId, lineId, newProductId) {
  if (!getProductById(newProductId)) return rebalanceCartBundles(cart);

  return rebalanceCartBundles(
    cart.map((item) => {
      if (item.lineId !== lineId || item.bundleGroupId !== bundleGroupId) return item;
      return { ...item, id: newProductId };
    }),
  );
}

export function setBundleComposition(cart, bundleGroupId, composition) {
  const totalUnits = composition.reduce((sum, entry) => sum + entry.quantity, 0);
  if (totalUnits !== BUNDLE_SIZE) return rebalanceCartBundles(cart);

  const withoutBundle = cart.filter((item) => item.bundleGroupId !== bundleGroupId);
  const newLines = composition
    .filter((entry) => entry.quantity > 0 && getProductById(entry.productId))
    .map((entry) => ({
      lineId: createCartLineId(),
      id: entry.productId,
      quantity: entry.quantity,
      bundleGroupId,
    }));

  return rebalanceCartBundles([...withoutBundle, ...newLines]);
}

export function getBundleLines(cart, bundleGroupId) {
  return rebalanceCartBundles(cart).filter((item) => item.bundleGroupId === bundleGroupId);
}
