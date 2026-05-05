"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/hero-construction.jpg"
          alt="Profesionální dřevostavba s konstrukčními deskami"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, hsl(148,62%,28%,0.95) 0%, hsl(148,62%,28%,0.80) 50%, hsl(148,62%,28%,0.40) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 container-narrow w-full section-padding">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-sm text-sm font-medium tracking-wide mb-6 border"
            style={{
              backgroundColor: "rgba(255,255,255,0.15)",
              color: "hsl(88,52%,50%)",
              borderColor: "rgba(255,255,255,0.20)",
            }}
          >
            JSD &amp; HSD konstrukční desky
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Jistota pro vaše stavby
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed max-w-xl">
            Lepší alternativa k OSB – vyšší pevnost, nižší bobtnání, hladký povrch.
            JSD a HSD desky pro profesionály. Stabilní dodávky, ověřená kvalita.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#poptavka"
              className="inline-flex items-center justify-center px-8 py-4 rounded-md font-semibold text-lg transition-colors text-white"
              style={{ backgroundColor: "hsl(88,52%,50%)" }}
            >
              Získat nabídku
            </a>
            <a
              href="tel:+420734699045"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md border-2 border-white/30 text-white font-medium hover:bg-white/10 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Kontaktovat obchodníka
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24"
        style={{
          background: "linear-gradient(to top, hsl(140,10%,97%), transparent)",
        }}
      />
    </section>
  );
}
