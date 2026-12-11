import { useState } from "react";
import { ArrowRight, ArrowUpRight, Globe, Menu, X } from "lucide-react";
import { useLang } from "../i18n";
import { useScrollSpy } from "../hooks";

const SECTIONS = ["home", "tentang", "visi-misi", "kontak"];

export function Emblem({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M3 18L9.5 7L14.5 15L17.5 11L21 18H3Z" fill="#F59E0B" fillOpacity="0.9" />
      <path d="M9.5 7L14.5 15H4.5L9.5 7Z" fill="#10B981" />
      <circle cx="17.5" cy="6.5" r="2" fill="#FBBF24" />
    </svg>
  );
}

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3 group">
      <div
        className={`${
          compact ? "w-10 h-10" : "w-11 h-11"
        } rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-emerald-600 p-0.5 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform`}
      >
        <div className="w-full h-full bg-charcoal-950 rounded-[10px] flex items-center justify-center">
          <Emblem size={compact ? 20 : 24} />
        </div>
      </div>
      <div>
        <span className="font-display font-bold text-white text-base sm:text-lg tracking-tight block leading-none">
          PT SORONG ENERGI
        </span>
        <span className="text-[11px] font-semibold tracking-[0.2em] text-amber-400 uppercase block mt-1">
          NUSANTARA
        </span>
      </div>
    </div>
  );
}

export default function Nav() {
  const { t, lang, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(SECTIONS);

  const links = [
    { id: "home", key: "nav_home" },
    { id: "tentang", key: "nav_about" },
    { id: "visi-misi", key: "nav_vision" },
    { id: "kontak", key: "nav_contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal-950/92 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" aria-label="PT Sorong Energi Nusantara">
            <BrandMark />
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`nav-link relative text-sm font-medium transition-colors ${
                  active === l.id ? "text-amber-400" : "text-slate-300 hover:text-amber-400"
                }`}
              >
                {t(l.key)}
                <span
                  className={`absolute -bottom-2 left-0 h-px bg-amber-400 transition-all duration-300 ${
                    active === l.id ? "w-full" : "w-0"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-label={lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span className="tabular-nums">{lang === "id" ? "ID" : "EN"}</span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-400">{lang === "id" ? "EN" : "ID"}</span>
            </button>

            <a
              href="#kontak"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-charcoal-950 font-semibold text-sm shadow-lg shadow-amber-500/20 transition-all"
            >
              <span>{t("nav_cta")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Tutup Menu" : "Buka Menu"}
              aria-expanded={open}
              className="lg:hidden p-2.5 rounded-xl bg-charcoal-800 text-slate-200 hover:bg-charcoal-700 border border-slate-700"
            >
              {open ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out bg-charcoal-900 border-t border-slate-800 ${
          open ? "max-h-[440px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-3 pb-6 space-y-2 shadow-2xl">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className={`mobile-link block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                active === l.id
                  ? "text-amber-400 bg-charcoal-800/70"
                  : "text-slate-200 hover:bg-charcoal-800"
              }`}
            >
              {t(l.key)}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#kontak"
              onClick={() => setOpen(false)}
              className="mobile-link flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-amber-500 text-charcoal-950 font-bold text-sm"
            >
              <span>{t("nav_cta")}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
