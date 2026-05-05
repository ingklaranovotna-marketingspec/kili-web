import Image from "next/image";
import { Phone, Mail, MapPin, Building2 } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="py-12 px-4 md:px-8"
      style={{ backgroundColor: "hsl(150,30%,12%)", color: "rgba(255,255,255,0.70)" }}
    >
      <div className="container-narrow">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Logo + description */}
          <div>
            <Image
              src="/kili-logo.png"
              alt="Kili"
              width={120}
              height={32}
              className="h-8 w-auto brightness-0 invert mb-4"
            />
            <p className="text-sm leading-relaxed">
              Kili, s.r.o. – spolehlivý dodavatel JSD a HSD konstrukčních desek pro profesionální
              stavebníky.
            </p>
          </div>

          {/* Sales rep */}
          <div>
            <h4 className="font-semibold text-white mb-3">Obchodní zástupce</h4>
            <ul className="space-y-2 text-sm">
              <li className="font-medium text-white">Josef Jarý</li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a
                  href="tel:+420734699045"
                  className="hover:text-white transition-colors"
                >
                  +420 734 699 045
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a
                  href="mailto:josef.jary@kili.cz"
                  className="hover:text-white transition-colors"
                >
                  josef.jary@kili.cz
                </a>
              </li>
            </ul>
          </div>

          {/* Company address */}
          <div>
            <h4 className="font-semibold text-white mb-3">Sídlo firmy</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                Hybešova 1647, 664 51 Šlapanice
              </li>
              <li className="flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                IČ: 47913797
              </li>
              <li>DIČ: CZ47913797</li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-3">Rychlé odkazy</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#poptavka" className="hover:text-white transition-colors">
                  Poptávka
                </a>
              </li>
              <li>
                <a href="#produkty" className="hover:text-white transition-colors">
                  Produkty
                </a>
              </li>
              <li>
                <a href="#podlahove-vytapeni" className="hover:text-white transition-colors">
                  Podlahové vytápění
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="border-t pt-6 text-center text-xs"
          style={{ borderColor: "rgba(255,255,255,0.10)" }}
        >
          <p>© 2026 Kili, s.r.o. Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  );
}
