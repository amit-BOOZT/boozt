import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import { CartProvider } from "./context/CartContext";
import "./styles.css";
import App from "./App.jsx";

function showBootError(message) {
  const root = document.getElementById("root");
  if (!root || root.childElementCount > 0) return;

  root.innerHTML = `
    <main dir="rtl" style="min-height:100vh;display:grid;place-items:center;padding:24px;background:#030406;color:#fff;text-align:center;font-family:Heebo,sans-serif">
      <div style="max-width:24rem">
        <h1 style="font-size:1.25rem;font-weight:800;margin:0 0 12px">שגיאה בטעינת האתר</h1>
        <p style="margin:0;color:#94a3b8;line-height:1.6">${message}</p>
        <button type="button" onclick="window.location.reload()" style="margin-top:20px;border:0;border-radius:999px;padding:12px 20px;background:#22d3ee;color:#020617;font-weight:800">רענון</button>
      </div>
    </main>
  `;
}

window.addEventListener("error", (event) => {
  showBootError(event.message || "שגיאה לא צפויה");
});

window.addEventListener("unhandledrejection", (event) => {
  showBootError(String(event.reason || "שגיאה לא צפויה"));
});

try {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <ErrorBoundary>
        <BrowserRouter>
          <CartProvider>
            <App />
          </CartProvider>
        </BrowserRouter>
      </ErrorBoundary>
    </StrictMode>,
  );
} catch (error) {
  showBootError(error instanceof Error ? error.message : "שגיאה בטעינת האתר");
}
