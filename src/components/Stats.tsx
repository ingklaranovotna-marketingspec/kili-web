"use client";

import { motion } from "framer-motion";
import { Calendar, Truck, CheckCircle } from "lucide-react";

const stats = [
  { icon: Calendar, value: "30+", label: "let na trhu" },
  { icon: Truck, value: "10 000+", label: "dodávek ročně" },
  { icon: CheckCircle, value: "100%", label: "kontrola kvality" },
];

export default function Stats() {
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Čísla, která mluví za nás</h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Důvěra se buduje výsledky. Tady jsou ty naše.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "rgba(136,204,68,0.20)" }}
              >
                <item.icon className="w-7 h-7" style={{ color: "hsl(88,52%,50%)" }} />
              </div>
              <p className="text-4xl font-bold mb-1">{item.value}</p>
              <p className="text-white/70">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
