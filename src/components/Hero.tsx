import type { CSSProperties } from "react";
import {
  ChevronRight,
  Flame,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLang } from "../i18n";
import heroPit from "../assets/hero-pit.jpg";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` } as CSSProperties);

function MineToJettyScene() {
  return (
    <svg
      className="w-full h-auto block"
      viewBox="0 0 540 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ilustrasi Tambang Batubara dan Pelabuhan Muat Sorong"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="540" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#091324" />
          <stop offset="60%" stopColor="#0F292E" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id="sunGlow" x1="420" y1="20" x2="420" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="seaGrad" x1="270" y1="185" x2="540" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0C4A6E" />
          <stop offset="100%" stopColor="#082F49" />
        </linearGradient>
      </defs>
      <rect width="540" height="270" fill="url(#skyGrad)" />
      <circle cx="430" cy="68" r="68" fill="url(#sunGlow)" />
      <circle cx="430" cy="68" r="22" fill="#FBBF24" fillOpacity="0.85" />
      <path d="M0 145L75 82L155 128L240 68L335 130L425 90L540 138V195H0V145Z" fill="#065F46" fillOpacity="0.55" />
      <path d="M40 155L135 95L220 142L310 88L415 148L540 112V195H40V155Z" fill="#047857" fillOpacity="0.7" />
      <path d="M0 120H145L185 152H0V120Z" fill="#1E293B" />
      <path d="M0 152H185L225 184H0V152Z" fill="#0F172A" />
      <path d="M0 184H225L265 215H0V184Z" fill="#020617" />
      <line x1="0" y1="120" x2="145" y2="120" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.7" />
      <line x1="0" y1="152" x2="185" y2="152" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.6" />
      <line x1="0" y1="184" x2="225" y2="184" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.5" />
      <circle cx="34" cy="112" r="9" fill="#10B981" />
      <circle cx="52" cy="110" r="11" fill="#059669" />
      <circle cx="72" cy="113" r="8" fill="#10B981" />
      <circle cx="95" cy="111" r="10" fill="#059669" />
      <line x1="175" y1="168" x2="365" y2="196" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
      <line x1="175" y1="168" x2="365" y2="196" stroke="#FEF3C7" strokeWidth="1" strokeDasharray="6 4" />
      <line x1="215" y1="174" x2="215" y2="205" stroke="#64748B" strokeWidth="2" />
      <line x1="265" y1="182" x2="265" y2="212" stroke="#64748B" strokeWidth="2" />
      <line x1="315" y1="189" x2="315" y2="218" stroke="#64748B" strokeWidth="2" />
      <path d="M235 205H540V270H205L235 205Z" fill="url(#seaGrad)" />
      <path d="M255 224H520" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="12 8" />
      <path d="M235 246H500" stroke="#38BDF8" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="18 10" />
      <rect x="345" y="192" width="46" height="14" rx="2" fill="#334155" />
      <rect x="358" y="176" width="16" height="18" rx="2" fill="#F59E0B" />
      <line x1="374" y1="182" x2="408" y2="196" stroke="#FBBF24" strokeWidth="3" />
      <path d="M398 202H496L486 220H406L398 202Z" fill="#E2E8F0" />
      <path d="M402 212H491L486 220H406L402 212Z" fill="#DC2626" />
      <path d="M412 202C418 193 432 193 438 202H412Z" fill="#0F172A" />
      <path d="M442 202C448 193 462 193 468 202H442Z" fill="#0F172A" />
      <rect x="472" y="188" width="14" height="14" rx="1.5" fill="#F8FAFC" />
      <rect x="475" y="191" width="8" height="4" fill="#0284C7" />
      <path d="M0 215H238L205 270H0V215Z" fill="#090D16" />
      <rect x="16" y="16" width="182" height="32" rx="8" fill="#080D17" fillOpacity="0.82" stroke="#1E293B" />
      <circle cx="32" cy="32" r="4" fill="#10B981" className="animate-blink" />
      <text x="44" y="36" fill="#E2E8F0" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
        0°52&apos;S 131°16&apos;E • SORONG
      </text>
    </svg>
  );
}

const METRICS = [
  {
    key: "1",
    icon: MapPin,
    tone: "amber",
    label: "metric1_label",
    value: "metric1_val",
    desc: "metric1_desc",
    raw: null as string | null,
  },
  {
    key: "2",
    icon: ShieldCheck,
    tone: "emerald",
    label: "metric2_label",
    value: "metric2_val",
    desc: "metric2_desc",
    raw: null,
  },
  {
    key: "3",
    icon: Flame,
    tone: "amber",
    label: "metric3_label",
    value: null,
    desc: "metric3_desc",
    raw: "5.400 – 6.100 GAR",
  },
  {
    key: "4",
    icon: Users,
    tone: "emerald",
    label: "metric4_label",
    value: "metric4_val",
    desc: "metric4_desc",
    raw: null,
  },
] as const;

export default function Hero() {
  const { t } = useLang();

  return (
    <section
      id="home"
      className="hero-atmosphere relative pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden border-b border-slate-800/80"
    >
      {/* Field photograph, heavily scrimmed so type stays crisp */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={heroPit}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/85 to-charcoal-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-charcoal-950/60" />
      </div>
      <div className="topo-pattern absolute inset-0 pointer-events-none" />

      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-36 sm:h-48 pointer-events-none opacity-35"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M0 150L180 95L390 140L640 70L920 135L1180 80L1440 125V220H0V150Z" fill="#064E3B" />
        <path d="M0 175L260 125L540 165L830 105L1120 155L1440 115V220H0V175Z" fill="#0F172A" />
        <path d="M0 198H1440V220H0V198Z" fill="#080D17" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: narrative */}
          <div className="lg:col-span-7">
            <div
              data-reveal
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-medium mb-6 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t("hero_badge")}</span>
            </div>

            <h1
              data-reveal
              style={delay(80)}
              className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[52px] text-white leading-[1.14] tracking-tight mb-6"
            >
              {t("hero_title")}
            </h1>

            <p
              data-reveal
              style={delay(160)}
              className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl"
            >
              {t("hero_subtitle")}
            </p>

            <div data-reveal style={delay(240)} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#tentang"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-charcoal-950 font-bold text-sm sm:text-base shadow-xl shadow-amber-500/25 transition-all"
              >
                <span>{t("hero_cta_primary")}</span>
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 backdrop-blur-sm font-semibold text-sm sm:text-base transition-all"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>{t("hero_cta_secondary")}</span>
              </a>
            </div>

            <p
              data-reveal
              style={delay(320)}
              className="mt-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400"
            >
              <span className="w-8 h-px bg-amber-500/70" aria-hidden="true" />
              {t("hero_photo_caption")}
            </p>
          </div>

          {/* Right: instrument panel */}
          <div className="lg:col-span-5">
            <div
              data-reveal
              style={delay(200)}
              className="glass-card rounded-3xl border border-slate-700/80 p-5 sm:p-6 shadow-2xl relative overflow-hidden"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-200">
                    {t("hero_card_header")}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[11px] font-bold whitespace-nowrap">
                  GMP CERTIFIED
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-800 bg-charcoal-950 mb-5">
                <MineToJettyScene />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-charcoal-950/80 border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">{t("hero_spec1_lbl")}</span>
                  <span className="font-display font-bold text-sm sm:text-base text-amber-400 mt-0.5 block tabular-nums">
                    5.400 – 6.100 GAR
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-charcoal-950/80 border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">{t("hero_spec2_lbl")}</span>
                  <span className="font-display font-bold text-sm sm:text-base text-emerald-400 mt-0.5 block">
                    {t("hero_spec2_val")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics band welded to the hero */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-14 lg:mt-16">
          {METRICS.map((m, i) => {
            const Icon = m.icon;
            const amber = m.tone === "amber";
            return (
              <div
                key={m.key}
                data-reveal
                style={delay(120 + i * 90)}
                className={`glass-card rounded-2xl p-6 border border-slate-700/70 transition-all ${
                  amber
                    ? "hover:border-amber-500/50"
                    : "hover:border-emerald-500/50"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${
                    amber
                      ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                      : "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t(m.label)}
                </p>
                <h3 className="font-display font-bold text-xl text-white mt-1">
                  {m.raw ?? t(m.value ?? "")}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{t(m.desc)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
