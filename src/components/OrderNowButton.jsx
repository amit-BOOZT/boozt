import { useEffect, useRef, useState } from "react";

const LOADING_MS = 650;

export default function OrderNowButton({ onOrder }) {
  const [isLoading, setIsLoading] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  const handleClick = () => {
    if (isLoading) return;

    setIsLoading(true);
    onOrder();

    timeoutRef.current = window.setTimeout(() => {
      setIsLoading(false);
    }, LOADING_MS);
  };

  return (
    <button
      type="button"
      className={`flavor-product-cta${isLoading ? " is-loading" : ""}`}
      onClick={handleClick}
      disabled={isLoading}
      aria-busy={isLoading}
    >
      <span className="flavor-product-cta-content">
        {isLoading ? <span className="flavor-product-cta-spinner" aria-hidden="true" /> : null}
        <span>הזמן עכשיו</span>
      </span>
    </button>
  );
}
