import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import BackButton from "./BackButton";

const IMAGES = {
  logo: "/images/boozt-logo.png",
};

const WHATSAPP_URL = "https://wa.me/972508504062";
const INSTAGRAM_URL = "https://www.instagram.com/boozt_il/";

const socialLinkClassName =
  "inline-flex min-h-10 min-w-10 touch-manipulation items-center justify-center rounded-full border border-white/10 bg-white/[0.04] p-2 text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10 sm:min-h-11 sm:min-w-11";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-[1.35rem] sm:w-[1.35rem]" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-[1.35rem] sm:w-[1.35rem]" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export default function Header() {
  const { itemCount } = useCart();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isCartPage = location.pathname === "/cart";
  const isCheckoutPage = location.pathname === "/checkout";
  const backTo = isCheckoutPage ? "/cart" : isCartPage ? "/" : null;

  return (
    <header className="sticky top-0 z-[110] isolate border-b border-white/10 bg-black shadow-[0_18px_60px_rgba(0,0,0,0.45)]">
      <div className="relative mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:min-h-0 lg:px-8">
        <div className="z-20 flex shrink-0 items-center justify-start gap-1.5 sm:gap-2">
          {backTo ? <BackButton to={backTo} compact /> : null}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className={socialLinkClassName}
          >
            <WhatsAppIcon />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className={socialLinkClassName}
          >
            <InstagramIcon />
          </a>
        </div>

        <Link
          to="/"
          className="absolute left-1/2 top-1/2 z-10 flex shrink-0 -translate-x-1/2 -translate-y-1/2 touch-manipulation items-center lg:static lg:translate-x-0 lg:translate-y-0"
          aria-label="BOOZT home"
        >
          <img
            src={IMAGES.logo}
            alt="BOOZT"
            className="h-10 w-auto max-w-[160px] object-contain sm:h-8 sm:max-w-[130px]"
          />
        </Link>

        {isHome ? (
          <nav className="hidden flex-1 items-center justify-center gap-7 text-sm text-slate-300 lg:flex">
            <a href="/#product" className="touch-manipulation transition hover:text-cyan-300">
              המוצר
            </a>
            <a href="/#faq" className="touch-manipulation transition hover:text-cyan-300">
              שאלות
            </a>
          </nav>
        ) : (
          <div className="hidden flex-1 lg:block" aria-hidden="true" />
        )}

        <div className="relative z-20 flex min-w-11 shrink-0 items-center justify-end gap-2 sm:gap-3">
          {!isCartPage ? (
            <Link
              to="/cart"
              aria-label={`עגלת קניות${itemCount > 0 ? `, ${itemCount} פריטים` : ""}`}
              className="relative inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center rounded-full border border-white/10 bg-white/[0.04] p-2.5 text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 6h15l-1.5 9h-12z" />
                <path d="M6 6 5 3H2" />
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
              </svg>
              {itemCount > 0 && (
                <span className="pointer-events-none absolute -left-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-400 px-1 text-[11px] font-black text-slate-950">
                  {itemCount}
                </span>
              )}
            </Link>
          ) : (
            <span className="inline-block min-w-11" aria-hidden="true" />
          )}
        </div>
      </div>
    </header>
  );
}
