"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const specs = [
  { label: "Struktura", osb: "Třívrstvá, směrově orientovaná", jsd: "Jednovrstvá, homogenní", hsd: "Třívrstvá, homogenní" },
  { label: "Pevnost v ohybu", osb: "cca 11 N/mm²", jsd: "až 18 N/mm²", hsd: "až 22 N/mm²", highlight: "hsd" },
  { label: "Pevnost v tlaku", osb: "cca 1 600 N/mm²", jsd: "2 550 N/mm²", hsd: "až 4 150 N/mm²", highlight: "hsd" },
  { label: "Bobtnání po 24h", osb: "15–20 %", jsd: "9–13 %", hsd: "7 %", highlight: "hsd", lowerBetter: true },
  { label: "Povrch", osb: "Hrubší", jsd: "Hladký, broušený K60", hsd: "Hladký, broušený K80", highlight: "both" },
  { label: "Orientace třísek", osb: "Směrově orientované", jsd: "Bez směrové orientace", hsd: "Bez směrové orientace", highlight: "both" },
  { label: "CNC opracování", osb: "Omezené", jsd: "Ideální", hsd: "Ideální", highlight: "both" },
  { label: "Norma", osb: "EN 300", jsd: "EN 312 (P5)", hsd: "EN 312 (P7)" },
  { label: "Formaldehyd", osb: "E1", jsd: "E1-LE", hsd: "E1-LE", highlight: "both" },
  { label: "Reakce na oheň", osb: "D-s2,d0", jsd: "D-s2,d0", hsd: "D-s2,d0" },
  { label: "Formát", osb: "Různé", jsd: "2 840 × 1 830 mm", hsd: "2 840 × 1 830 mm" },
  { label: "Tloušťky", osb: "Různé", jsd: "8–25 mm", hsd: "12, 15, 18 mm" },
];

export default function ProductComparison() {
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
          <span
            className="inline-block px-4 py-1.5 rounded-sm text-sm font-medium tracking-wide mb-4 border"
            style={{
              backgroundColor: "rgba(136,204,68,0.10)",
              color: "hsl(88,52%,50%)",
              borderColor: "rgba(136,204,68,0.20)",
            }}
          >
            Technické srovnání
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(150,30%,12%)] mb-4">
            Jakou desku zvolit pro váš projekt?
          </h2>
          <p className="text-[hsl(150,12%,45%)] text-lg max-w-2xl mx-auto">
            JSD a HSD desky nabízí lepší parametry než klasické OSB – vyšší pevnost, nižší bobtnání
            a hladký povrch pro přesné CNC opracování.
          </p>
        </motion.div>

        {/* Product cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl overflow-hidden border border-[hsl(140,14%,87%)] bg-white shadow-sm"
          >
            <div className="relative h-56">
              <Image
                src="/jsd-deska-clean.jpg"
                alt="JSD P5 konstrukční deska – detail povrchu a struktury"
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <span
                className="inline-block px-3 py-1 rounded-sm text-xs font-medium mb-3 border"
                style={{
                  backgroundColor: "rgba(136,204,68,0.10)",
                  color: "hsl(88,52%,50%)",
                  borderColor: "rgba(136,204,68,0.20)",
                }}
              >
                Náhrada OSB3 · Hladký povrch · EN 312 (P5)
              </span>
              <h3 className="text-xl font-bold text-[hsl(150,30%,12%)]">JSD P5</h3>
              <p className="text-[hsl(150,12%,45%)] mt-2">Jednovrstvá, homogenní konstrukce bez směrové orientace. Ideální pro podlahové systémy a dřevostavby.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl overflow-hidden border border-[hsl(140,14%,87%)] bg-white shadow-sm"
          >
            <div className="relative h-56">
              <Image
                src="/hsd-deska-cropped.jpg"
                alt="HSD P7 konstrukční deska – detail povrchu a struktury"
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <span
                className="inline-block px-3 py-1 rounded-sm text-xs font-medium mb-3 border"
                style={{
                  backgroundColor: "rgba(136,204,68,0.10)",
                  color: "hsl(88,52%,50%)",
                  borderColor: "rgba(136,204,68,0.20)",
                }}
              >
                Náhrada OSB4 · Prémiový výkon · EN 312 (P7)
              </span>
              <h3 className="text-xl font-bold text-[hsl(150,30%,12%)]">HSD P7</h3>
              <p className="text-[hsl(150,12%,45%)] mt-2">Třívrstvá, homogenní deska s nejvyšší pevností. Pro náročné konstrukční aplikace a průmyslové stavby.</p>
            </div>
          </motion.div>
        </div>

        {/* Specs table */}
        <p className="text-xs text-center text-[hsl(150,12%,45%)] mb-2 md:hidden">← Tabulku lze posunout →</p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-x-auto rounded-xl border border-[hsl(140,14%,87%)] bg-white shadow-sm"
        >
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="border-b border-[hsl(140,14%,87%)]">
                <th className="text-left p-4 font-semibold text-[hsl(150,30%,12%)] w-40">Parametr</th>
                <th className="text-center p-4 font-semibold text-[hsl(150,12%,45%)]">OSB</th>
                <th
                  className="text-center p-4 font-semibold"
                  style={{ color: "hsl(148,62%,28%)" }}
                >
                  JSD P5
                </th>
                <th
                  className="text-center p-4 font-semibold"
                  style={{ color: "hsl(148,62%,28%)" }}
                >
                  HSD P7
                </th>
              </tr>
            </thead>
            <tbody>
              {specs.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-[hsl(140,14%,87%)] last:border-0 ${
                    i % 2 === 0 ? "bg-white" : "bg-[hsl(140,10%,97%)]"
                  }`}
                >
                  <td className="p-4 font-medium text-[hsl(150,30%,12%)]">{row.label}</td>
                  <td className="p-4 text-center text-[hsl(150,12%,45%)]">{row.osb}</td>
                  <td
                    className={`p-4 text-center font-medium ${
                      row.highlight === "both" || row.highlight === "jsd"
                        ? "text-[hsl(148,62%,28%)]"
                        : "text-[hsl(150,30%,12%)]"
                    }`}
                  >
                    {row.jsd}
                  </td>
                  <td
                    className={`p-4 text-center font-medium ${
                      row.highlight === "both" || row.highlight === "hsd"
                        ? "text-[hsl(148,62%,28%)]"
                        : "text-[hsl(150,30%,12%)]"
                    }`}
                  >
                    {row.hsd}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-4 py-3 text-xs text-[hsl(150,12%,45%)] border-t border-[hsl(140,14%,87%)]">
            Všechny desky vyráběné dle norem EN 312 / EN 300. Parametry pro tloušťku 12–18 mm. Výrobce: DDL Lukavec.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
