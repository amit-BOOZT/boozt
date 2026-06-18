import { useCart } from "../context/CartContext";

export default function CartToast() {
  const { toastMessage } = useCart();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-[300] -translate-x-1/2 rounded-full border border-cyan-300/40 bg-slate-950 px-6 py-3 text-sm font-black text-cyan-100 shadow-[0_0_50px_rgba(56,189,248,0.35)] backdrop-blur-md"
    >
      {toastMessage}
    </div>
  );
}
