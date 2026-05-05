"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Small delay so it doesn't flash on load
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
      role="dialog"
      aria-label="Souhlas s cookies"
    >
      <div
        className="max-w-4xl mx-auto rounded-xl border shadow-xl p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center gap-4"
        style={{
          backgroundColor: "white",
          borderColor: "hsl(140,14%,87%)",
        }}
      >
        <div className="flex-1">
          <p className="text-sm font-semibold text-[hsl(150,30%,12%)] mb-1">
            Používáme cookies
          </p>
          <p className="text-xs text-[hsl(150,12%,45%)] leading-relaxed">
            Tento web používá cookies pro zajištění základní funkcionality a analytiku návštěvnosti.
            Přijmutím souhlasíte s jejich zpracováním dle naší{" "}
            <a
              href="#"
              className="underline hover:opacity-80"
              style={{ color: "hsl(148,62%,28%)" }}
            >
              zásady ochrany osobních údajů
            </a>
            .
          </p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0 flex-wrap">
          <button
            onClick={decline}
            className="px-4 py-2 text-sm rounded-md border border-[hsl(140,14%,87%)] text-[hsl(150,12%,45%)] hover:bg-[hsl(140,12%,92%)] transition-colors"
          >
            Odmítnout
          </button>
          <button
            onClick={accept}
            className="px-5 py-2 text-sm rounded-md font-semibold text-white transition-colors"
            style={{ backgroundColor: "hsl(148,62%,28%)" }}
          >
            Přijmout vše
          </button>
          <button
            onClick={decline}
            className="p-1.5 rounded-md text-[hsl(150,12%,45%)] hover:bg-[hsl(140,12%,92%)] transition-colors"
            aria-label="Zavřít"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
