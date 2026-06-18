// Product catalog used by the cart. Update prices, details, and images here.
export const PRODUCTS = {
  "boozt-mint": {
    id: "boozt-mint",
    name: "BOOZT Mint",
    hebrewName: "מנטה",
    price: 35,
    currency: "ILS",
    details: ["65mg caffeine", "20 pouches", "Sugar-free", "Mint"],
    image: "/images/flavor-mint.png",
  },
  "boozt-bubblegum": {
    id: "boozt-bubblegum",
    name: "BOOZT Bubble Gum",
    hebrewName: "מסטיק",
    price: 35,
    currency: "ILS",
    details: ["65mg caffeine", "20 pouches", "Sugar-free", "Bubble Gum"],
    image: "/images/flavor-bubblegum.png",
  },
  "boozt-watermelon": {
    id: "boozt-watermelon",
    name: "BOOZT Watermelon",
    hebrewName: "אבטיח",
    price: 35,
    currency: "ILS",
    details: ["65mg caffeine", "20 pouches", "Sugar-free", "Watermelon"],
    image: "/images/flavor-watermelon.png",
  },
};

// Maps flavor carousel ids to cart product ids.
export const FLAVOR_TO_PRODUCT_ID = {
  mint: "boozt-mint",
  bubblegum: "boozt-bubblegum",
  watermelon: "boozt-watermelon",
};

export function getProductById(productId) {
  return PRODUCTS[productId] ?? null;
}
