import type { CSSProperties } from "react";
import {
  Award,
  FlaskConical,
  Handshake,
  HardHat,
  HeartHandshake,
  Pickaxe,
  ShieldAlert,
  Ship,
  Sprout,
  Trees,
  Workflow,
} from "lucide-react";
import { renderRich, useLang } from "../i18n";
import jetty from "../assets/jetty.jpg";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` } as CSSProperties);

const STEPS = [
  { n: "01", icon: Pickaxe, tone: "amber", title: "step1_title", desc: "step1_desc" },
  { n: "02", icon: FlaskConical, tone: "emerald", title: "step2_title", desc: "step2_desc" },
  { n: "03", icon: Ship, tone: "amber", title: "step3_title", desc: "step3_desc" },
  { n: "04", icon: Trees, tone: "emerald", title: "step4_title", desc: "step4_desc" },
] as const;

const VALUES = [
  { icon: Award, tone: "amber", title: "val1_title", desc: "val1_desc" },
  { icon: HardHat, tone: "emerald", title: "val2_title", desc: "val2_desc" },
  { icon: Trees, tone: "emerald", title: "val3_title", desc: "val3_desc" },
  { icon: Handshake, tone: "amber", title: "val4_title", desc: "val4_desc" },
] as const;

const PILLARS = [
  {
    icon: ShieldAlert,
    box: "bg-charcoal-900 text-amber-400",
    edge: "hover:border-amber-500/60",
    title: "esg1_title",
    desc: "esg1_desc",
  },
  {
    icon: Sprout,
    box: "bg-emerald-700 text-white",
    edge: "hover:border-emerald-500/60",
    title: "esg2_title",
    desc: "esg2_desc",
  },
  {
    icon: HeartHandshake,
    box: "bg-navy-900 text-emerald-400",
    edge: "hover:border-amber-500/60",
    title: "esg3_title",
    desc: "esg3_desc",
  },
] as const;

export default function About() {
  const { t } = useLang();

  return (
    <section id="tentang" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: integrated value chain board */}
          <div className="lg:col-span-6 relative" data-reveal>
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-charcoal-950 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                    Integrated Value Chain
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-0.5">
                    {t("flow_title")}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Workflow className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              <ol className="space-y-3.5">
                {STEPS.map((s) => {
                  const Icon = s.icon;
                  const amber = s.tone === "amber";
                  return (
                    <li
                      key={s.n}
                      className={`flex items-center gap-4 p-4 rounded-2xl bg-charcoal-900/90 border border-slate-800 transition-all ${
                        amber ? "hover:border-amber-500/50" : "hover:border-emerald-500/50"
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-xl font-display font-extrabold text-sm flex items-center justify-center shrink-0 border tabular-nums ${
                          amber
                            ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                            : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                        }`}
                      >
                        {s.n}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display font-bold text-sm text-white">{t(s.title)}</h4>
                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{t(s.desc)}</p>
                      </div>
                      <Icon
                        className={`w-5 h-5 shrink-0 ${amber ? "text-amber-400/80" : "text-emerald-400/80"}`}
                        aria-hidden="true"
                      />
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Right: narrative + core values */}
          <div className="lg:col-span-6 lg:pl-4">
            <span
              data-reveal
              className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full mb-4"
            >
              {t("about_eyebrow")}
            </span>
            <h2
              data-reveal
              style={delay(60)}
              className="font-display font-extrabold text-3xl sm:text-4xl text-charcoal-900 leading-tight mb-5"
            >
              {t("about_title")}
            </h2>
            <p
              data-reveal
              style={delay(120)}
              className="text-slate-600 text-base leading-relaxed mb-4"
            >
              {renderRich(t("about_p1"), "ap1")}
            </p>
            <p
              data-reveal
              style={delay(160)}
              className="text-slate-600 text-base leading-relaxed mb-8"
            >
              {t("about_p2")}
            </p>

            <div data-reveal style={delay(200)}>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-charcoal-900 mb-4">
                {t("values_heading")}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {VALUES.map((v) => {
                  const Icon = v.icon;
                  const amber = v.tone === "amber";
                  return (
                    <div
                      key={v.title}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 transition-colors"
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                          amber ? "bg-navy-900 text-amber-400" : "bg-navy-900 text-emerald-400"
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-charcoal-900">{t(v.title)}</h4>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{t(v.desc)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Jetty field band */}
        <div
          data-reveal
          className="mt-24 relative rounded-3xl overflow-hidden border border-slate-200 shadow-2xl grain"
        >
          <img
            src={jetty}
            alt={t("jetty_caption")}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/95 via-charcoal-950/70 to-charcoal-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 to-transparent" />
          <div className="relative z-10 min-h-[340px] sm:min-h-[420px] flex flex-col justify-between gap-10 p-6 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
                FIG. 02 — Marine Terminal
              </span>
            </div>
            <div>
              <p className="font-display font-extrabold text-white text-2xl sm:text-4xl leading-tight max-w-2xl">
                {t("jetty_caption")}
              </p>
              <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl border-t border-white/20 pt-5">
                {[
                  ["jetty_stat1_lbl", "jetty_stat1_val"],
                  ["jetty_stat2_lbl", "jetty_stat2_val"],
                  ["jetty_stat3_lbl", "jetty_stat3_val"],
                ].map(([lbl, val]) => (
                  <div key={lbl}>
                    <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300/90">
                      {t(lbl)}
                    </span>
                    <span className="block font-display font-bold text-sm sm:text-xl text-amber-400 mt-1 tabular-nums">
                      {t(val)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ESG pillars */}
        <div className="mt-24 pt-16 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span data-reveal className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
              {t("esg_eyebrow")}
            </span>
            <h3
              data-reveal
              style={delay(60)}
              className="font-display font-extrabold text-2xl sm:text-3xl text-charcoal-900 mt-2"
            >
              {t("esg_title")}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  data-reveal
                  style={delay(i * 100)}
                  className={`rounded-2xl bg-slate-50 p-8 border border-slate-200 ${p.edge} hover:shadow-xl transition-all group`}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform ${p.box}`}
                  >
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-charcoal-900 mb-3">
                    {t(p.title)}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{t(p.desc)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
