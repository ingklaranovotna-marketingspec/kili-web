"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "#produkty", label: "Produkty" },
  { href: "#vyhody", label: "Výhody" },
  { href: "#podlahove-vytapeni", label: "Podlahové vytápění" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[hsl(140,14%,87%)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-narrow flex items-center justify-between h-16 px-4 md:px-8">
        <a href="#" className="flex items-center">
          <Image
            src="/kili-logo.png"
            alt="Kili"
            width={120}
            height={32}
            className={`h-8 w-auto transition-all ${scrolled ? "" : "brightness-0 invert"}`}
            priority
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? "text-[hsl(150,12%,45%)] hover:text-[hsl(150,30%,12%)]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#poptavka"
            className="px-5 py-2 rounded-md text-sm font-semibold transition-colors"
            style={{
              backgroundColor: "hsl(88,52%,50%)",
              color: "white",
            }}
          >
            Poptat
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden ${scrolled ? "text-[hsl(150,30%,12%)]" : "text-white"}`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[hsl(140,14%,87%)] px-4 pb-4 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-[hsl(150,30%,12%)] py-2"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#poptavka"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-5 py-3 rounded-md text-sm font-semibold text-white"
            style={{ backgroundColor: "hsl(88,52%,50%)" }}
          >
            Poptat
          </a>
        </div>
      )}
    </header>
  );
}
