"use client";

import { motion } from "framer-motion";
import { CheckCircle, Award, Truck, HeadphonesIcon, Package } from "lucide-react";

const features = [
  {
    icon: CheckCircle,
    title: "Stabilní parametry",
    text: "Každá deska splňuje přísné normy. Žádná překvapení na stavbě.",
  },
  {
    icon: Award,
    title: "Certifikovaná výroba",
    text: "Kompletní certifikace dle evropských standardů.",
  },
  {
    icon: Truck,
    title: "Spolehlivé dodávky",
    text: "Vlastní logistika. Termíny, které dodržíme.",
  },
  {
    icon: HeadphonesIcon,
    title: "Technická podpora",
    text: "Odborný tým připravený řešit vaše dotazy.",
  },
  {
    icon: Package,
    title: "Dlouhodobá dostupnost",
    text: "Skladové zásoby pro okamžité expedice.",
  },
];

export default function Solution() {
  return (
    <section
      className="section-padding text-white"
      style={{ backgroundColor: "hsl(148,62%,28%)" }}
    >
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Řešení, které funguje
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            JSD a HSD desky – plnohodnotná náhrada OSB3 a OSB4 s lepšími parametry.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {features.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center p-6 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
              style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
            >
              <div
                className="w-12 h-12 rounded-md flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "rgba(136,204,68,0.20)" }}
              >
                <item.icon className="w-6 h-6" style={{ color: "hsl(88,52%,50%)" }} />
              </div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
