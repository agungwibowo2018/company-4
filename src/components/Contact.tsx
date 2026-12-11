import { useState, type CSSProperties, type FormEvent } from "react";
import {
  AlertCircle,
  Building2,
  Check,
  Clock,
  ExternalLink,
  Landmark,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { useLang } from "../i18n";
import { supabase } from "../lib/supabase";

type Fields = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

const EMPTY: Fields = { fullName: "", company: "", email: "", phone: "", message: "" };

function SorongMap() {
  const { t } = useLang();
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-charcoal-950 relative">
      <svg
        className="w-full h-56 block"
        viewBox="0 0 460 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Peta Lokasi Operasional Sorong Papua Barat Daya"
      >
        <rect width="460" height="220" fill="#081626" />
        <g stroke="#1E293B" strokeWidth="1">
          <line x1="0" y1="55" x2="460" y2="55" />
          <line x1="0" y1="110" x2="460" y2="110" />
          <line x1="0" y1="165" x2="460" y2="165" />
          <line x1="115" y1="0" x2="115" y2="220" />
          <line x1="230" y1="0" x2="230" y2="220" />
          <line x1="345" y1="0" x2="345" y2="220" />
        </g>
        <path
          d="M165 25L255 18L360 35L445 65L460 135L420 195L290 205L210 175L155 130L140 75L165 25Z"
          fill="#0F2922"
          stroke="#10B981"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <ellipse
          cx="95"
          cy="82"
          rx="28"
          ry="14"
          transform="rotate(-15 95 82)"
          fill="#0F2922"
          stroke="#10B981"
          strokeOpacity="0.35"
        />
        <ellipse
          cx="122"
          cy="118"
          rx="14"
          ry="8"
          fill="#0F2922"
          stroke="#10B981"
          strokeOpacity="0.35"
        />
        <path
          d="M295 95 Q 245 105 182 108"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeDasharray="5 4"
        />
        <circle cx="182" cy="108" r="14" fill="#10B981" fillOpacity="0.25" className="animate-beacon" />
        <circle cx="182" cy="108" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="85" y="124" width="128" height="24" rx="6" fill="#0F172A" stroke="#10B981" strokeOpacity="0.6" />
        <text x="94" y="139" fill="#ECFDF5" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600">
          {t("map_site")}
        </text>
        <circle cx="295" cy="95" r="14" fill="#F59E0B" fillOpacity="0.25" className="animate-beacon" />
        <circle cx="295" cy="95" r="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="260" y="60" width="134" height="24" rx="6" fill="#0F172A" stroke="#F59E0B" strokeOpacity="0.6" />
        <text x="269" y="75" fill="#FFFBEB" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600">
          {t("map_mine")}
        </text>
        <g transform="translate(418, 34)">
          <circle cx="0" cy="0" r="14" fill="#0F172A" stroke="#334155" />
          <path d="M0 -9L3 0L0 9L-3 0Z" fill="#F59E0B" />
          <text x="-3.5" y="-11" fill="#94A3B8" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="700">
            U
          </text>
        </g>
        <g transform="translate(30, 196)">
          <line x1="0" y1="0" x2="46" y2="0" stroke="#94A3B8" strokeWidth="2" />
          <line x1="0" y1="-4" x2="0" y2="4" stroke="#94A3B8" strokeWidth="2" />
          <line x1="46" y1="-4" x2="46" y2="4" stroke="#94A3B8" strokeWidth="2" />
          <text x="52" y="4" fill="#94A3B8" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="600">
            25 km
          </text>
        </g>
      </svg>
      <div className="bg-charcoal-900 px-4 py-3 border-t border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{t("map_region")}</span>
        </div>
        <a
          href="https://maps.google.com/?q=Kota+Sorong,+Papua+Barat+Daya"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
        >
          <span>{t("map_open")}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export default function Contact() {
  const { t, lang } = useLang();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [category, setCategory] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<(Fields & { category: number; ticket: string }) | null>(null);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) =>
    setFields((f) => ({ ...f, [k]: e.target.value }));

  const inputCls =
    "w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-charcoal-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all";
  const labelCls = "block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2";

  async function submit(e: FormEvent) {
    e.preventDefault();
    const { fullName, company, email, phone, message } = fields;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fullName || !company || !email || !phone || !message) {
      setError("err_required");
      setSent(null);
      return;
    }
    if (!emailPattern.test(email)) {
      setError("err_email");
      setSent(null);
      return;
    }
    setError(null);
    const ticket = "SEN-" + Math.floor(100000 + Math.random() * 900000);
    const { error: dbError } = await supabase.from("kontak").insert({
      full_name: fullName,
      company,
      email,
      phone,
      category,
      message,
      ticket,
    });
    if (dbError) {
      setError("err_required");
      return;
    }
    setSent({ ...fields, category, ticket });
  }

  function reset() {
    setFields(EMPTY);
    setCategory(0);
    setSent(null);
    setError(null);
  }

  const offices = [
    {
      icon: Building2,
      box: "bg-emerald-50 text-emerald-700 border-emerald-200",
      labelTone: "text-emerald-700",
      label: "office1_label",
      title: "office1_title",
      address:
        "Jl. Basuki Rahmat Km. 9,5, Kelurahan Klasaman, Distrik Sorong Timur, Kota Sorong, Papua Barat Daya 98416",
    },
    {
      icon: Landmark,
      box: "bg-amber-50 text-amber-600 border-amber-200",
      labelTone: "text-amber-600",
      label: "office2_label",
      title: "office2_title",
      address:
        "Menara Sudirman Lt. 18, Jl. Jend. Sudirman Kav. 60, Jakarta Selatan 12190, Indonesia",
    },
  ];

  return (
    <section id="kontak" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span
            data-reveal
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 bg-emerald-100 px-3.5 py-1.5 rounded-full mb-4"
          >
            {t("contact_eyebrow")}
          </span>
          <h2
            data-reveal
            style={{ "--reveal-delay": "60ms" } as CSSProperties}
            className="font-display font-extrabold text-3xl sm:text-4xl text-charcoal-900"
          >
            {t("contact_title")}
          </h2>
          <p
            data-reveal
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
            className="text-slate-600 text-base mt-3"
          >
            {t("contact_subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: offices, channels, map */}
          <div className="lg:col-span-5 space-y-6">
            {offices.map((o) => {
              const Icon = o.icon;
              return (
                <div
                  key={o.title}
                  data-reveal
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${o.box}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider block ${o.labelTone}`}
                      >
                        {t(o.label)}
                      </span>
                      <h3 className="font-display font-bold text-base text-charcoal-900 mt-0.5">
                        {t(o.title)}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{o.address}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            <div
              data-reveal
              className="bg-charcoal-900 text-white rounded-2xl p-6 border border-slate-800 space-y-4"
            >
              <h4 className="font-display font-bold text-base text-white">{t("contact_direct")}</h4>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">+62 (0951) 324-8890 / +62 21-520-9910</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-slate-300">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <a href="mailto:info@sorongenergi.co.id" className="hover:text-amber-400 transition-colors">
                    info@sorongenergi.co.id (Umum)
                  </a>
                  <a
                    href="mailto:commercial@sorongenergi.co.id"
                    className="hover:text-amber-400 transition-colors"
                  >
                    commercial@sorongenergi.co.id (Komersial)
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{t("contact_hours")}</span>
              </div>
            </div>

            <div data-reveal>
              <SorongMap />
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <div
              data-reveal
              style={{ "--reveal-delay": "120ms" } as CSSProperties}
              className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl"
            >
              <h3 className="font-display font-bold text-2xl text-charcoal-900 mb-2">
                {t("form_heading")}
              </h3>
              <p className="text-sm text-slate-500 mb-7">{t("form_subheading")}</p>

              {sent && (
                <div className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display font-bold text-base text-emerald-950">
                        {t("ok_title")}
                      </h4>
                      <p className="text-sm text-emerald-800 mt-1 leading-relaxed">
                        {lang === "id" ? (
                          <>
                            Terima kasih <strong>{sent.fullName}</strong> ({sent.company}).
                            Permintaan Anda terkait kategori{" "}
                            <strong>“{t(`opt${sent.category + 1}`)}”</strong> telah tercatat dengan
                            nomor referensi <strong>#{sent.ticket}</strong>. Tim kami akan segera
                            menghubungi Anda melalui <strong>{sent.email}</strong>.
                          </>
                        ) : (
                          <>
                            Thank you <strong>{sent.fullName}</strong> ({sent.company}). Your inquiry
                            regarding <strong>“{t(`opt${sent.category + 1}`)}”</strong> has been logged
                            under reference <strong>#{sent.ticket}</strong>. Our team will reach out to
                            you via <strong>{sent.email}</strong> shortly.
                          </>
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={reset}
                        className="mt-3 text-xs font-bold uppercase tracking-wider text-emerald-700 hover:text-emerald-950 underline"
                      >
                        {t("ok_reset")}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0" aria-hidden="true" />
                  <span>{t(error)}</span>
                </div>
              )}

              {!sent && (
                <form onSubmit={submit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className={labelCls}>
                        {t("lbl_name")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        required
                        value={fields.fullName}
                        onChange={set("fullName")}
                        placeholder={t("ph_name")}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className={labelCls}>
                        {t("lbl_company")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        required
                        value={fields.company}
                        onChange={set("company")}
                        placeholder={t("ph_company")}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className={labelCls}>
                        {t("lbl_email")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={fields.email}
                        onChange={set("email")}
                        placeholder={t("ph_email")}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelCls}>
                        {t("lbl_phone")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={fields.phone}
                        onChange={set("phone")}
                        placeholder={t("ph_phone")}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="category" className={labelCls}>
                      {t("lbl_category")} <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={category}
                      onChange={(e) => setCategory(Number(e.target.value))}
                      className={inputCls}
                    >
                      <option value={0}>{t("opt1")}</option>
                      <option value={1}>{t("opt2")}</option>
                      <option value={2}>{t("opt3")}</option>
                      <option value={3}>{t("opt4")}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelCls}>
                      {t("lbl_message")} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={fields.message}
                      onChange={set("message")}
                      placeholder={t("ph_message")}
                      className={inputCls}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-white font-bold text-sm shadow-lg transition-all"
                  >
                    <Send className="w-4 h-4 text-amber-400" aria-hidden="true" />
                    <span>{t("btn_submit")}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
