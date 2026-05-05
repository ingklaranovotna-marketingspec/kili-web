"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const businessTypes = [
  "Stavební firma",
  "Dřevostavby",
  "Podlahářská firma",
  "Stavebniny / distribuce",
  "Průmyslová výstavba",
  "Jiné",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    company: "",
    contact: "",
    phone: "",
    email: "",
    businessType: "",
    volume: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await supabase.from("contacts").insert([{
        company: form.company,
        contact_name: form.contact,
        phone: form.phone,
        email: form.email,
        business_type: form.businessType,
        volume: form.volume,
      }]);
    } catch {
      // ignore — still show success
    }
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section
        id="poptavka"
        className="section-padding"
        style={{ backgroundColor: "hsl(100,20%,95%)" }}
      >
        <div className="container-narrow max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-12 border border-[hsl(140,14%,87%)] shadow-sm"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: "hsl(88,52%,50%,0.15)" }}
            >
              <svg
                className="w-8 h-8"
                style={{ color: "hsl(88,52%,50%)" }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[hsl(150,30%,12%)] mb-3">
              Děkujeme za poptávku!
            </h2>
            <p className="text-[hsl(150,12%,45%)] mb-6">
              Ozveme se vám do 24 hodin v pracovní dny.
            </p>
            <p className="text-sm text-[hsl(150,12%,45%)]">
              Váš obchodní zástupce:{" "}
              <strong className="text-[hsl(150,30%,12%)]">Josef Jarý</strong>
            </p>
            <a
              href={`mailto:josef.jary@kili.cz?subject=Poptávka – ${encodeURIComponent(form.company)}`}
              className="mt-4 inline-block text-sm underline"
              style={{ color: "hsl(148,62%,28%)" }}
            >
              josef.jary@kili.cz
            </a>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="poptavka"
      className="section-padding"
      style={{ backgroundColor: "hsl(100,20%,95%)" }}
    >
      <div className="container-narrow max-w-2xl mx-auto">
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
              backgroundColor: "rgba(136,204,68,0.10)",
              color: "hsl(88,52%,50%)",
              borderColor: "rgba(136,204,68,0.20)",
            }}
          >
            Nezávazná poptávka
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(150,30%,12%)] mb-4">
            Získejte nabídku na míru
          </h2>
          <p className="text-[hsl(150,12%,45%)] text-lg">
            Vyplňte formulář a připravíme vám nabídku na míru.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-xl p-4 sm:p-8 border border-[hsl(140,14%,87%)] shadow-sm space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-[hsl(150,30%,12%)] mb-1.5">
                Firma *
              </label>
              <input
                type="text"
                name="company"
                required
                value={form.company}
                onChange={handleChange}
                placeholder="Vaše firma s.r.o."
                className="w-full px-4 py-3 rounded-md border border-[hsl(140,14%,87%)] text-[hsl(150,30%,12%)] placeholder:text-[hsl(150,12%,65%)] focus:outline-none focus:ring-2 focus:ring-[hsl(148,62%,28%)] focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[hsl(150,30%,12%)] mb-1.5">
                Kontaktní osoba *
              </label>
              <input
                type="text"
                name="contact"
                required
                value={form.contact}
                onChange={handleChange}
                placeholder="Jan Novák"
                className="w-full px-4 py-3 rounded-md border border-[hsl(140,14%,87%)] text-[hsl(150,30%,12%)] placeholder:text-[hsl(150,12%,65%)] focus:outline-none focus:ring-2 focus:ring-[hsl(148,62%,28%)] focus:border-transparent transition"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-[hsl(150,30%,12%)] mb-1.5">
                Telefon *
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+420 xxx xxx xxx"
                className="w-full px-4 py-3 rounded-md border border-[hsl(140,14%,87%)] text-[hsl(150,30%,12%)] placeholder:text-[hsl(150,12%,65%)] focus:outline-none focus:ring-2 focus:ring-[hsl(148,62%,28%)] focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[hsl(150,30%,12%)] mb-1.5">
                E-mail *
              </label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jan@firma.cz"
                className="w-full px-4 py-3 rounded-md border border-[hsl(140,14%,87%)] text-[hsl(150,30%,12%)] placeholder:text-[hsl(150,12%,65%)] focus:outline-none focus:ring-2 focus:ring-[hsl(148,62%,28%)] focus:border-transparent transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[hsl(150,30%,12%)] mb-1.5">
              Typ podnikání
            </label>
            <select
              name="businessType"
              value={form.businessType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md border border-[hsl(140,14%,87%)] text-[hsl(150,30%,12%)] focus:outline-none focus:ring-2 focus:ring-[hsl(148,62%,28%)] focus:border-transparent transition bg-white"
            >
              <option value="">Vyberte typ podnikání</option>
              {businessTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[hsl(150,30%,12%)] mb-1.5">
              Odhadovaný objem nákupu
            </label>
            <input
              type="text"
              name="volume"
              value={form.volume}
              onChange={handleChange}
              placeholder="např. 500 m² / měsíc"
              className="w-full px-4 py-3 rounded-md border border-[hsl(140,14%,87%)] text-[hsl(150,30%,12%)] placeholder:text-[hsl(150,12%,65%)] focus:outline-none focus:ring-2 focus:ring-[hsl(148,62%,28%)] focus:border-transparent transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-md font-semibold text-white transition-colors disabled:opacity-70"
            style={{ backgroundColor: "hsl(88,52%,50%)" }}
          >
            {loading ? "Odesílám..." : "Odeslat poptávku"}
          </button>

          <p className="text-xs text-center text-[hsl(150,12%,45%)]">
            Odesláním formuláře souhlasíte se zpracováním osobních údajů pro
            účely obchodní nabídky.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
