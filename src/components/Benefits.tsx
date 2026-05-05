"use client";

import { motion } from "framer-motion";
import { Zap, ShieldCheck, TrendingUp, Handshake } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Rychlejší dokončení projektů",
    text: "Materiál na místě včas. Bez čekání, bez prostojů.",
  },
  {
    icon: ShieldCheck,
    title: "Nižší riziko reklamací",
    text: "Konzistentní kvalita eliminuje vady a předělávky.",
  },
  {
    icon: TrendingUp,
    title: "Předvídatelné náklady",
    text: "Stabilní ceny a jasné podmínky pro lepší plánování.",
  },
  {
    icon: Handshake,
    title: "Spolehlivé partnerství",
    text: "Dlouhodobá spolupráce postavená na důvěře a výsledcích.",
  },
];

export default function Benefits() {
  return (
    <section className="section-padding" style={{ backgroundColor: "hsl(100,20%,95%)" }}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(150,30%,12%)] mb-4">
            Co získáte spoluprací s námi
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white rounded-lg p-6 border border-[hsl(140,14%,87%)]"
            >
              <div
                className="w-10 h-10 rounded-md flex items-center justify-center mb-4"
                style={{ backgroundColor: "hsl(148,62%,28%)" }}
              >
                <item.icon className="w-5 h-5 text-white" />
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
