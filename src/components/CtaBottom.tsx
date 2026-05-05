"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CtaBottom() {
  return (
    <section
      className="section-padding text-white"
      style={{ backgroundColor: "hsl(148,62%,28%)" }}
    >
      <div className="container-narrow text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Jistota pro vaše stavby začíná zde
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
            Připojte se ke stovkám spokojených B2B partnerů. Získejte nabídku ještě dnes.
          </p>
          <a
            href="#poptavka"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-md font-semibold text-lg transition-colors text-white hover:opacity-90"
            style={{ backgroundColor: "hsl(88,52%,50%)" }}
          >
            Získat nabídku
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
