"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Thermometer, Droplets, CheckCircle, Star, TreePine, Award } from "lucide-react";

const floorFeatures = [
  { icon: Thermometer, text: "Rovnoměrný rozvod tepla díky frézovaným drážkám" },
  { icon: Droplets, text: "Suchá montáž bez anhydritu a betonu" },
  { icon: CheckCircle, text: "Rychlá instalace, okamžitá pochůznost" },
];

const palubkyFeatures = [
  { icon: Star, text: "Kvalita AB – minimální suky a vady" },
  { icon: TreePine, text: "Masivní smrkové dřevo" },
  { icon: Award, text: "Výrobce DDL Lukavec" },
  { icon: CheckCircle, text: "Vhodné pro obklady stěn i stropů" },
];

export default function ProductsExtra() {
  return (
    <section className="section-padding" style={{ backgroundColor: "hsl(140,12%,92%,0.30)" }}>
      <div className="container-narrow">
        {/* Floor heating section */}
        <motion.div
          id="podlahove-vytapeni"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <div className="text-center mb-10">
            <span
              className="inline-block px-4 py-1.5 rounded-sm text-sm font-medium tracking-wide mb-4 border"
              style={{
                backgroundColor: "rgba(136,204,68,0.10)",
                color: "hsl(88,52%,50%)",
                borderColor: "rgba(136,204,68,0.20)",
              }}
            >
              Podlahové vytápění
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(150,30%,12%)] mb-4">
              JSD P5 desky pro podlahové topení
            </h2>
            <p className="text-[hsl(150,12%,45%)] text-lg max-w-2xl mx-auto">
              Desky JSD P5 s frézovanými drážkami pro trubky podlahového vytápění – rychlá montáž,
              rovnoměrný rozvod tepla a suchá instalace bez mokrých procesů.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-xl overflow-hidden border border-[hsl(140,14%,87%)] shadow-sm"
            >
              <div className="relative h-64 md:h-72">
                <Image
                  src="/podlahove_jsd1.jpeg"
                  alt="JSD P5 deska s frézovanými drážkami pro podlahové vytápění"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-xl overflow-hidden border border-[hsl(140,14%,87%)] shadow-sm"
            >
              <div className="relative h-64 md:h-72">
                <Image
                  src="/podlahove_jsd2.jpeg"
                  alt="JSD P5 deska s trubkami podlahového topení"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {floorFeatures.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex flex-col items-center text-center p-5 rounded-lg bg-white border border-[hsl(140,14%,87%)]"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                  style={{ backgroundColor: "rgba(136,204,68,0.10)" }}
                >
                  <item.icon className="w-6 h-6" style={{ color: "hsl(88,52%,50%)" }} />
                </div>
                <p className="text-sm font-medium text-[hsl(150,30%,12%)]">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Palubky section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-sm text-sm font-medium tracking-wide mb-4 border"
            style={{
              backgroundColor: "rgba(21,128,61,0.10)",
              color: "hsl(148,62%,28%)",
              borderColor: "rgba(21,128,61,0.20)",
            }}
          >
            Doplňkový sortiment
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(150,30%,12%)] mb-4">
            Palubky v kvalitě AB
          </h2>
          <p className="text-[hsl(150,12%,45%)] text-lg max-w-2xl mx-auto">
            Nabízíme také smrkové palubky v kvalitě AB od výrobce DDL Lukavec – ideální pro
            interiérové obklady stěn a stropů.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-8 max-w-md mx-auto"
        >
          <a
            href="https://www.kili.cz/rezivo/palubky-a-podlahovky/"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl overflow-hidden border border-[hsl(140,14%,87%)] shadow-sm hover:shadow-md hover:border-[hsl(148,62%,28%,0.4)] transition-all group"
          >
            <div className="relative h-64 md:h-72">
              <Image
                src="/palubka.jpg"
                alt="Smrkové palubky v kvalitě AB – DDL Lukavec"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <div className="p-3 text-center bg-white">
              <p className="text-sm font-medium" style={{ color: "hsl(148,62%,28%)" }}>
                Zobrazit palubky na kili.cz →
              </p>
            </div>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {palubkyFeatures.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center p-4 rounded-lg bg-white border border-[hsl(140,14%,87%)]"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-2"
                style={{ backgroundColor: "rgba(21,128,61,0.10)" }}
              >
                <item.icon className="w-5 h-5" style={{ color: "hsl(148,62%,28%)" }} />
              </div>
              <p className="text-sm text-[hsl(150,30%,12%)]">{item.text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
