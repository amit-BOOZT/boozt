import { useCart } from "../context/CartContext";

export default function AddToCartButton({ productId, className = "", children = "הוסף לעגלה" }) {
  const { addToCart } = useCart();

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    addToCart(productId);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onPointerDown={(event) => event.stopPropagation()}
      aria-label="הוסף לעגלה"
      className={
        className ||
        "mt-5 inline-flex w-full touch-manipulation justify-center rounded-full bg-cyan-400 px-7 py-4 text-center font-black text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-200 electric-glow"
      }
    >
      {children}
    </button>
  );
}
