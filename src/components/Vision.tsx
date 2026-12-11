import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Compass, Layers, ShieldCheck, Target, TrendingUp, Users } from "lucide-react";
import { renderRich, useLang } from "../i18n";
import { supabase } from "../lib/supabase";

const ICONS: Record<string, any> = { Compass, Layers, ShieldCheck, Target, TrendingUp, Users };

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` } as CSSProperties);

type Row = {
  id: number;
  type: "vision" | "mission";
  number: string | null;
  icon: string | null;
  tone: "amber" | "emerald" | null;
  title_id: string | null;
  title_en: string | null;
  desc_id: string | null;
  desc_en: string | null;
  sort_order: number;
};

export default function Vision() {
  const { t, lang } = useLang();
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    supabase
      .from("visi_misi")
      .select("*")
      .order("sort_order", { ascending: true })
      .then(({ data }) => setRows((data as Row[]) ?? []));
  }, []);

  const vision = rows.find((r) => r.type === "vision");
  const missions = rows.filter((r) => r.type === "mission");

  const title = (r: Row) => (lang === "id" ? r.title_id : r.title_en) ?? "";
  const desc = (r: Row) => (lang === "id" ? r.desc_id : r.desc_en) ?? "";

  return (
    <section
      id="visi-misi"
      className="py-20 lg:py-28 bg-charcoal-900 text-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 hairline-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span
            data-reveal
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-400 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full mb-4"
          >
            {t("vm_eyebrow")}
          </span>
          <h2
            data-reveal
            style={delay(60)}
            className="font-display font-extrabold text-3xl sm:text-4xl text-white"
          >
            {t("vm_title")}
          </h2>
        </div>

        <div
          data-reveal
          style={delay(120)}
          className="rounded-3xl bg-gradient-to-r from-navy-900 via-charcoal-800 to-emerald-950/80 p-8 sm:p-12 border border-amber-500/30 shadow-2xl mb-14 relative overflow-hidden"
        >
          <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-amber-500 via-amber-400 to-emerald-500" />
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
            <div className="shrink-0">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-amber-500 text-charcoal-950 font-display font-extrabold text-sm uppercase tracking-wider">
                <Compass className="w-5 h-5" aria-hidden="true" />
                <span>{t("vision_label")}</span>
              </div>
            </div>
            <blockquote className="font-display font-bold text-xl sm:text-2xl lg:text-[26px] text-white leading-snug">
              {vision ? desc(vision) : t("vision_text")}
            </blockquote>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Target className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-2xl text-white">{t("mission_label")}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(missions.length ? missions : []).map((m, i) => {
              const Icon = ICONS[m.icon ?? "Layers"] ?? Layers;
              const amber = m.tone === "amber";
              return (
                <div
                  key={m.id}
                  data-reveal
                  style={delay(i * 90)}
                  className={`rounded-2xl bg-charcoal-800/80 border border-slate-700/80 p-7 flex items-start gap-5 transition-all ${
                    amber ? "hover:border-amber-500/50" : "hover:border-emerald-500/50"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl border text-emerald-400 flex items-center justify-center shrink-0 font-display font-extrabold text-lg tabular-nums ${
                      amber
                        ? "bg-amber-500/20 border-amber-500/30 text-amber-400"
                        : "bg-emerald-600/20 border-emerald-500/30"
                    }`}
                  >
                    {m.number}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${amber ? "text-emerald-400" : "text-amber-400"}`}
                        aria-hidden="true"
                      />
                      <h4 className="font-display font-bold text-lg text-white">{title(m)}</h4>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {renderRich(desc(m), `m${m.number}`)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
