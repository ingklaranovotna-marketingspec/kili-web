"use client";

import { motion } from "framer-motion";
import { Clock, AlertTriangle, Users, ShieldX } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Zpoždění dodávek",
    text: "Stavba stojí. Každý den prodlení stojí peníze a důvěru klienta.",
  },
  {
    icon: AlertTriangle,
    title: "Nestabilní kvalita",
    text: "Různé šarže, různé parametry. Reklamace a přepracování na stavbě.",
  },
  {
    icon: Users,
    title: "Prostoje na stavbě",
    text: "Chybějící materiál znamená nečinné pracovníky a propadlé termíny.",
  },
  {
    icon: ShieldX,
    title: "Nespolehlivý dodavatel",
    text: "Sliby bez záruky. Změny cen ze dne na den. Žádná jistota.",
  },
];

export default function Problems() {
  return (
    <section className="section-padding" style={{ backgroundColor: "hsl(140,12%,92%)" }}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(150,30%,12%)] mb-4">
            Problémy, které brzdí vaše projekty a ohrožují vaši reputaci.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-4 p-5 rounded-lg bg-white border border-[hsl(140,14%,87%)] group hover:border-red-200 transition-colors"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-md flex items-center justify-center group-hover:bg-red-100 transition-colors"
                style={{ backgroundColor: "hsl(0,84%,60%,0.10)" }}>
                <item.icon className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-[hsl(150,30%,12%)] mb-1">
                  {item.title}
                </h3>
                <p className="text-[hsl(150,12%,45%)] leading-relaxed">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
