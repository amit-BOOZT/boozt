import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartBundleUpsell from "../components/CartBundleUpsell";
import CartBundleCard from "../components/CartBundleCard";
import CartDesktopSidebar from "../components/cart/CartDesktopSidebar";
import CartEmptyState from "../components/cart/CartEmptyState";
import CartMobileCheckoutBar from "../components/cart/CartMobileCheckoutBar";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import Header from "../components/Header";

export default function CartPage() {
  const { cartItems, total } = useCart();
  const navigate = useNavigate();
  const isEmpty = cartItems.length === 0;

  return (
    <div dir="rtl" className="relative min-h-screen text-center text-white">
      <div className="background-lightning" aria-hidden="true" />
      <Header />

      <main className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <h1 className="text-3xl font-black sm:text-5xl">העגלה שלך</h1>
        <p className="mt-3 text-slate-400">עדכנו כמויות, הסירו פריטים, והמשיכו לקופה כשתהיו מוכנים.</p>

        {isEmpty ? (
          <CartEmptyState />
        ) : (
          <>
            <CartBundleUpsell />

            <ul className="mt-6 space-y-4 text-right sm:mt-10">
              {cartItems.map((item) => (
                <li key={item.type === "bundle" ? item.bundleId : item.lineId}>
                  {item.type === "bundle" ? (
                    <CartBundleCard bundle={item} />
                  ) : (
                    <CartItem item={item} />
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-4 pb-28 text-right lg:hidden">
              <CartSummary compact />
            </div>

            <div className="mt-8 hidden lg:grid lg:grid-cols-[1fr_320px] lg:items-start lg:gap-6">
              <div className="hidden lg:block" />
              <CartDesktopSidebar onCheckout={() => navigate("/checkout")} />
            </div>

            <CartMobileCheckoutBar total={total} onCheckout={() => navigate("/checkout")} />
          </>
        )}
      </main>
    </div>
  );
}
