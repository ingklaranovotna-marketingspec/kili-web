"use client";

import { motion } from "framer-motion";
import { Building2, Home, Layers, Store, Factory } from "lucide-react";

const customers = [
  {
    icon: Building2,
    title: "Stavební firmy",
    text: "Obvodové a příčkové konstrukce pro bytové i komerční projekty.",
  },
  {
    icon: Home,
    title: "Dřevostavby",
    text: "Kompletní systémy pro montované a prefabrikované domy.",
  },
  {
    icon: Layers,
    title: "Podlahové systémy",
    text: "Konstrukční desky pro suché i plovoucí podlahy.",
  },
  {
    icon: Store,
    title: "Distribuce a maloobchod",
    text: "Spolehlivé zásobování pro stavebniny a prodejce.",
  },
  {
    icon: Factory,
    title: "Průmyslová výstavba",
    text: "Řešení pro haly, sklady a průmyslové objekty.",
  },
];

export default function TargetCustomers() {
  return (
    <section className="section-padding" style={{ backgroundColor: "hsl(140,10%,97%)" }}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(150,30%,12%)] mb-4">
            Pro koho jsou naše desky určeny
          </h2>
          <p className="text-[hsl(150,12%,45%)] text-lg max-w-xl mx-auto">
            Spolupracujeme s profesionály napříč stavebním odvětvím.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {customers.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center p-6 rounded-lg bg-white border border-[hsl(140,14%,87%)] hover:border-[hsl(148,62%,28%,0.3)] transition-colors"
            >
              <div
                className="w-12 h-12 rounded-md flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "hsl(140,12%,92%)" }}
              >
                <item.icon className="w-6 h-6" style={{ color: "hsl(148,62%,28%)" }} />
              </div>
              <h3 className="font-semibold text-[hsl(150,30%,12%)] mb-2">{item.title}</h3>
              <p className="text-sm text-[hsl(150,12%,45%)] leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
