import { Mail, MapPin, Phone } from "lucide-react";
import { useLang } from "../i18n";
import { BrandMark } from "./Nav";

export default function Footer() {
  const { t } = useLang();

  const links = [
    { id: "home", key: "nav_home" },
    { id: "tentang", key: "nav_about" },
    { id: "visi-misi", key: "nav_vision" },
    { id: "kontak", key: "nav_contact" },
  ];

  return (
    <footer className="bg-charcoal-950 text-slate-400 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          <div className="lg:col-span-5">
            <a href="#home" className="inline-block mb-4">
              <BrandMark compact />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">{t("footer_desc")}</p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              {t("footer_nav")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="hover:text-amber-400 transition-colors">
                    {t(l.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              {t("footer_office")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                <span>Jl. Basuki Rahmat Km. 9,5, Kota Sorong, Papua Barat Daya 98416</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">+62 (0951) 324-8890</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <a href="mailto:info@sorongenergi.co.id" className="hover:text-amber-400 transition-colors">
                  info@sorongenergi.co.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{t("footer_copy")}</p>
          <p>{t("footer_tag")}</p>
        </div>
      </div>
    </footer>
  );
}
