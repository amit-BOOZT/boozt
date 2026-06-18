export const FLAVOR_OPTIONS = [
  {
    id: "mint",
    name: "Mint",
    hebrew: "מנטה",
    badge: "הכי נמכר",
    badgeKey: "best-seller",
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.38)",
    image: "/images/flavor-mint.png",
    price: 35,
    pouches: 20,
  },
  {
    id: "bubblegum",
    name: "Bubble Gum",
    hebrew: "מסטיק",
    accent: "#f472b6",
    glow: "rgba(244, 114, 182, 0.38)",
    image: "/images/flavor-bubblegum.png",
    price: 35,
    pouches: 20,
  },
  {
    id: "watermelon",
    name: "Watermelon",
    hebrew: "אבטיח",
    accent: "#22c55e",
    glow: "rgba(34, 197, 94, 0.38)",
    image: "/images/flavor-watermelon.png",
    price: 35,
    pouches: 20,
  },
];

export function getPricePerPouch(price, pouches) {
  return (price / pouches).toFixed(2);
}

export const FLAVOR_CAROUSEL_SLIDES = [
  ...FLAVOR_OPTIONS.map((flavor) => ({
    type: "flavor",
    id: flavor.id,
    ariaLabel: `טעם ${flavor.hebrew}`,
    flavor,
  })),
  {
    type: "mix-bundle",
    id: "flavor-mix-bundle",
    ariaLabel: "באנדל כל הטעמים",
  },
];
