import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "id" | "en";

type Dict = Record<string, string>;

export const translations: Record<Lang, Dict> = {
  id: {
    nav_home: "Halaman Depan",
    nav_about: "Tentang Kami",
    nav_vision: "Visi & Misi",
    nav_contact: "Kontak Kami",
    nav_cta: "Hubungi Kami",
    hero_badge: "Operasional Pertambangan Batubara • Sorong, Papua Barat Daya",
    hero_title: "Energi Andal dari Timur Indonesia untuk Kemajuan Berkelanjutan",
    hero_subtitle:
      "PT Sorong Energi Nusantara mengintegrasikan praktik pertambangan modern berstandar keselamatan tinggi dengan kelestarian ekosistem dan pemberdayaan masyarakat Papua.",
    hero_cta_primary: "Tentang Perusahaan",
    hero_cta_secondary: "Hubungi Tim Kami",
    hero_card_header: "Ringkasan Operasional Sorong",
    hero_spec1_lbl: "Spesifikasi Kalori",
    hero_spec2_lbl: "Akses Pengapalan",
    hero_spec2_val: "Jetty Laut Dalam",
    hero_photo_caption: "Tambang terbuka Klasaman — bench eksplorasi subuh",
    metric1_label: "Lokasi Operasional",
    metric1_val: "Sorong, Papua",
    metric1_desc: "Pusat operasional pertambangan batubara di Papua Barat Daya",
    metric2_label: "Standar K3 & Operasi",
    metric2_val: "Zero Accident",
    metric2_desc: "Penerapan Good Mining Practice & budaya Zero Harm",
    metric3_label: "Kualitas Kalori Batubara",
    metric3_desc: "Kadar sulfur & abu rendah untuk pembangkit & industri",
    metric4_label: "Pemberdayaan Lokal",
    metric4_val: "100% Komitmen CSR",
    metric4_desc: "Kemitraan berkelanjutan bersama masyarakat adat Sorong",
    flow_title: "Alur Operasional Terintegrasi Sorong",
    step1_title: "Eksplorasi & Penambangan Presisi",
    step1_desc: "Pemetaan geologi 3D & ekstraksi selektif berstandar keselamatan tinggi.",
    step2_title: "Pengolahan & Kontrol Kualitas Lab",
    step2_desc: "Crushing & pengujian laboratorium terakreditasi untuk jaminan kalori GAR.",
    step3_title: "Logistik Tertutup & Jetty Sorong",
    step3_desc: "Jalur hauling bebas debu menuju pelabuhan muat perairan dalam Sorong.",
    step4_title: "Reklamasi & Revegetasi Progresif",
    step4_desc: "Pemulihan lahan pascatambang dengan flora asli Papua secara berkelanjutan.",
    about_eyebrow: "Tentang Kami",
    about_title: "Membangun Ketahanan Energi Nasional dari Bumi Papua Barat Daya",
    about_p1:
      "<strong>PT Sorong Energi Nusantara</strong> adalah perusahaan pertambangan batubara yang beroperasi di wilayah Sorong, Provinsi Papua Barat Daya. Didirikan dengan semangat tata kelola pertambangan yang baik (<em>Good Mining Practice</em>), kami mengelola sumber daya energi secara terintegrasi mulai dari eksplorasi, penambangan ramah lingkungan, pengolahan, hingga fasilitas pelabuhan muat (<em>jetty</em>).",
    about_p2:
      "Posisi geografis Sorong yang strategis di bibir Samudera Pasifik menjadikan rantai pasok kami sangat efisien untuk memenuhi kebutuhan energi industri nasional maupun mitra internasional.",
    values_heading: "Nilai-Nilai Inti Perusahaan (Core Values)",
    val1_title: "Integritas & Tata Kelola",
    val1_desc: "Kepatuhan penuh pada regulasi ESDM & transparansi bisnis.",
    val2_title: "Keselamatan Utama",
    val2_desc: "Tidak ada kompromi terhadap keselamatan & kesehatan kerja.",
    val3_title: "Keberlanjutan Lingkungan",
    val3_desc: "Perlindungan keanekaragaman hayati hutan & pesisir Papua.",
    val4_title: "Sinergi Lokal",
    val4_desc: "Tumbuh harmonis bersama masyarakat adat Papua Barat Daya.",
    jetty_caption: "Jetty muat perairan dalam Sorong — pelayaran perdana subuh",
    jetty_stat1_lbl: "Kapasitas Muat",
    jetty_stat1_val: "8.000 TDW",
    jetty_stat2_lbl: "Draft Aman",
    jetty_stat2_val: "12,4 m",
    jetty_stat3_lbl: "Frekuensi",
    jetty_stat3_val: "14 kapal/bulan",
    esg_eyebrow: "Komitmen Operasional",
    esg_title: "3 Pilar Keberlanjutan & Tanggung Jawab (ESG)",
    esg1_title: "Keselamatan Kerja (Zero Harm)",
    esg1_desc:
      "Menerapkan sistem manajemen keselamatan pertambangan (SMKP) secara ketat, pemantauan geoteknik lereng 24/7, serta pelatihan sertifikasi berkala bagi seluruh pekerja dan kontraktor.",
    esg2_title: "Reklamasi & Pelestarian Alam Papua",
    esg2_desc:
      "Pengelolaan air asam tambang berstandar baku mutu lingkungan, revegetasi progresif dengan spesies tanaman endemik Papua, serta perlindungan ekosistem pesisir Sorong.",
    esg3_title: "Pengembangan Masyarakat Adat (CSR)",
    esg3_desc:
      "Program beasiswa putra-putri daerah Sorong, pelatihan tenaga kerja lokal, dukungan infrastruktur kesehatan kampung, serta kemitraan rantai pasok bagi UMKM asli Papua.",
    vm_eyebrow: "Arah Strategis Perusahaan",
    vm_title: "Visi & Misi PT Sorong Energi Nusantara",
    vision_label: "VISI PERUSAHAAN",
    vision_text:
      "“Menjadi perusahaan pertambangan batubara terkemuka di Indonesia Timur yang unggul dalam efisiensi operasional, berstandar keselamatan tinggi, dan selaras dengan kelestarian alam serta kesejahteraan masyarakat Papua.”",
    mission_label: "Misi Kami",
    m1_title: "Praktik Pertambangan yang Baik",
    m1_desc:
      "Menjalankan praktik pertambangan yang baik (<em>Good Mining Practice</em>) dengan teknologi modern yang ramah lingkungan dan berkelanjutan di seluruh wilayah konsesi.",
    m2_title: "Budaya K3 Zero Harm",
    m2_desc:
      "Mengutamakan budaya keselamatan dan kesehatan kerja (<em>Zero Harm</em>) di seluruh lini operasi, transportasi, hingga fasilitas pelabuhan muat.",
    m3_title: "Nilai Tambah & Pasokan Andal",
    m3_desc:
      "Memberikan nilai tambah optimal bagi pemegang saham dan mitra bisnis melalui jaminan kualitas serta ketepatan waktu pasokan energi batubara.",
    m4_title: "Pemberdayaan Masyarakat Sorong",
    m4_desc:
      "Berkontribusi aktif dalam pembangunan ekonomi lokal, peningkatan akses pendidikan, dan kemandirian masyarakat adat di Sorong, Papua Barat Daya.",
    contact_eyebrow: "Kontak Kami",
    contact_title: "Terhubung dengan Tim Korporat & Operasional Kami",
    contact_subtitle:
      "Silakan hubungi kami untuk pertanyaan komersial pembelian batubara, kemitraan vendor, maupun informasi operasional di Sorong, Papua Barat Daya.",
    office1_label: "Site Office (Kantor Operasional)",
    office1_title: "Kantor Operasional Sorong",
    office2_label: "Representative Office",
    office2_title: "Kantor Perwakilan Komersial",
    contact_direct: "Saluran Komunikasi Resmi",
    contact_hours: "Senin – Jumat: 08.00 – 17.00 WIT",
    map_open: "Buka Google Maps",
    map_region: "Kota Sorong, Papua Barat Daya",
    map_site: "Site Office & Jetty Sorong",
    map_mine: "Area Tambang Klasaman",
    map_route: "Koridor Hauling",
    form_heading: "Kirim Pesan Kepada Kami",
    form_subheading:
      "Lengkapi formulir di bawah ini. Tim kami akan merespons dalam waktu maksimal 1x24 jam hari kerja.",
    lbl_name: "Nama Lengkap",
    lbl_company: "Perusahaan / Instansi",
    lbl_email: "Alamat Email",
    lbl_phone: "No. Telepon / WhatsApp",
    lbl_category: "Kategori Keperluan",
    lbl_message: "Isi Pesan",
    ph_name: "Contoh: Budi Santoso",
    ph_company: "Contoh: PT Nusantara Power",
    ph_email: "nama@perusahaan.com",
    ph_phone: "+62 812-xxxx-xxxx",
    ph_message: "Tuliskan rincian kebutuhan, spesifikasi batubara, atau pertanyaan Anda...",
    opt1: "Kerja Sama Bisnis & Pembelian Batubara (Offtaker)",
    opt2: "Vendor & Pengadaan Barang/Jasa",
    opt3: "Pertanyaan Umum & Informasi Korporat",
    opt4: "Karier & Pengembangan SDM Lokal",
    btn_submit: "Kirim Pesan Sekarang",
    err_required: "Mohon lengkapi seluruh kolom wajib (*) sebelum mengirim pesan.",
    err_email: "Format alamat email tidak valid. Contoh: nama@perusahaan.com",
    err_generic: "Mohon lengkapi semua kolom yang bertanda wajib (*).",
    ok_title: "Pesan Berhasil Terkirim!",
    ok_reset: "Kirim Pesan Lainnya",
    footer_desc:
      "Perusahaan pertambangan batubara terintegrasi di Sorong, Papua Barat Daya. Berkomitmen menghadirkan energi andal dengan standar keselamatan tinggi dan pelestarian lingkungan Papua.",
    footer_nav: "Navigasi Cepat",
    footer_office: "Kantor Operasional Sorong",
    footer_copy: "© 2026 PT Sorong Energi Nusantara. Hak Cipta Dilindungi Undang-Undang.",
    footer_tag: "Good Mining Practice • Sorong, Papua Barat Daya, Indonesia",
  },
  en: {
    nav_home: "Home",
    nav_about: "About Us",
    nav_vision: "Vision & Mission",
    nav_contact: "Contact Us",
    nav_cta: "Contact Us",
    hero_badge: "Coal Mining Operations • Sorong, Southwest Papua",
    hero_title: "Reliable Energy from Eastern Indonesia for Sustainable Progress",
    hero_subtitle:
      "PT Sorong Energi Nusantara integrates high-safety modern coal mining practices with ecosystem preservation and local Papuan community empowerment.",
    hero_cta_primary: "About Company",
    hero_cta_secondary: "Contact Our Team",
    hero_card_header: "Sorong Operational Overview",
    hero_spec1_lbl: "Calorific Specification",
    hero_spec2_lbl: "Shipping Access",
    hero_spec2_val: "Deep-Water Jetty",
    hero_photo_caption: "Klasaman open pit — dawn exploration bench",
    metric1_label: "Operational Hub",
    metric1_val: "Sorong, Papua",
    metric1_desc: "Coal mining operational center in Southwest Papua",
    metric2_label: "HSE & Operation Standard",
    metric2_val: "Zero Accident",
    metric2_desc: "Strict Good Mining Practice & Zero Harm culture",
    metric3_label: "Coal Calorific Value",
    metric3_desc: "Low sulfur & ash content for power plants & industries",
    metric4_label: "Local Empowerment",
    metric4_val: "100% CSR Commitment",
    metric4_desc: "Sustainable partnerships with indigenous Sorong communities",
    flow_title: "Sorong Integrated Value Chain",
    step1_title: "Exploration & Precision Mining",
    step1_desc: "3D geological mapping & selective extraction with strict safety protocols.",
    step2_title: "Processing & Accredited Lab QC",
    step2_desc: "Crushing & certified laboratory testing ensuring consistent GAR calorific value.",
    step3_title: "Enclosed Logistics & Sorong Jetty",
    step3_desc: "Dust-controlled hauling corridors leading directly to Sorong deep-water jetty.",
    step4_title: "Progressive Reclamation & Revegetation",
    step4_desc: "Continuous post-mining land restoration utilizing endemic Papuan flora.",
    about_eyebrow: "About Us",
    about_title: "Building National Energy Resilience from Southwest Papua",
    about_p1:
      "<strong>PT Sorong Energi Nusantara</strong> is a coal mining company operating in Sorong, Southwest Papua Province. Founded on the principles of <em>Good Mining Practice</em>, we manage energy resources in an integrated manner from exploration, eco-conscious mining, and processing to dedicated <em>jetty</em> loading facilities.",
    about_p2:
      "Sorong's strategic geographical position on the Pacific rim makes our supply chain highly efficient in meeting both domestic industrial energy demands and international partners.",
    values_heading: "Corporate Core Values",
    val1_title: "Integrity & Governance",
    val1_desc: "Full compliance with mining regulations & business transparency.",
    val2_title: "Safety First",
    val2_desc: "Zero compromise on occupational health and workplace safety.",
    val3_title: "Environmental Sustainability",
    val3_desc: "Protecting Papua's unique forest and coastal biodiversity.",
    val4_title: "Local Synergy",
    val4_desc: "Growing harmoniously alongside indigenous Papuan communities.",
    jetty_caption: "Sorong deep-water loading jetty — first light departure",
    jetty_stat1_lbl: "Loading Capacity",
    jetty_stat1_val: "8,000 TDW",
    jetty_stat2_lbl: "Safe Draft",
    jetty_stat2_val: "12.4 m",
    jetty_stat3_lbl: "Frequency",
    jetty_stat3_val: "14 vessels/mo",
    esg_eyebrow: "Operational Commitment",
    esg_title: "3 Pillars of Sustainability & Responsibility (ESG)",
    esg1_title: "Workplace Safety (Zero Harm)",
    esg1_desc:
      "Implementing strict mining safety management systems (SMKP), 24/7 slope geotechnical monitoring, and certified training for all personnel and contractors.",
    esg2_title: "Reclamation & Papua Conservation",
    esg2_desc:
      "Environmental-grade acid mine drainage treatment, progressive revegetation using endemic Papuan flora, and coastal ecosystem protection.",
    esg3_title: "Indigenous Community Development (CSR)",
    esg3_desc:
      "Scholarships for Sorong youth, local workforce skill training, village healthcare infrastructure support, and supply chain partnerships for native Papuan MSMEs.",
    vm_eyebrow: "Corporate Strategic Direction",
    vm_title: "Vision & Mission of PT Sorong Energi Nusantara",
    vision_label: "OUR VISION",
    vision_text:
      "“To become the leading coal mining company in Eastern Indonesia, excelling in operational efficiency, upholding the highest safety standards, and harmonizing with nature conservation and the prosperity of the Papuan people.”",
    mission_label: "Our Mission",
    m1_title: "Good Mining Practices",
    m1_desc:
      "Executing <em>Good Mining Practices</em> utilizing modern, environmentally friendly, and sustainable technologies across all concession areas.",
    m2_title: "Zero Harm Safety Culture",
    m2_desc:
      "Prioritizing occupational health and safety (<em>Zero Harm</em>) across all operational lines, hauling routes, and jetty loading terminals.",
    m3_title: "Optimal Value & Reliable Supply",
    m3_desc:
      "Delivering optimal added value for shareholders and business partners through guaranteed coal quality and on-time delivery.",
    m4_title: "Sorong Community Empowerment",
    m4_desc:
      "Actively contributing to local economic development, educational access, and self-reliance of indigenous communities in Sorong, Southwest Papua.",
    contact_eyebrow: "Contact Us",
    contact_title: "Connect with Our Corporate & Operational Teams",
    contact_subtitle:
      "Reach out to us for commercial coal procurement inquiries, vendor partnerships, or operational information in Sorong, Southwest Papua.",
    office1_label: "Site Office",
    office1_title: "Sorong Site Office",
    office2_label: "Representative Office",
    office2_title: "Commercial Representative Office",
    contact_direct: "Official Communication Channels",
    contact_hours: "Monday – Friday: 08:00 AM – 05:00 PM (WIT)",
    map_open: "Open Google Maps",
    map_region: "Sorong City, Southwest Papua",
    map_site: "Site Office & Jetty Sorong",
    map_mine: "Klasaman Mining Area",
    map_route: "Hauling Corridor",
    form_heading: "Send Us a Message",
    form_subheading:
      "Complete the form below. Our team will respond within 1x24 business hours.",
    lbl_name: "Full Name",
    lbl_company: "Company / Institution",
    lbl_email: "Email Address",
    lbl_phone: "Phone / WhatsApp Number",
    lbl_category: "Inquiry Category",
    lbl_message: "Message Details",
    ph_name: "e.g. Budi Santoso",
    ph_company: "e.g. PT Nusantara Power",
    ph_email: "name@company.com",
    ph_phone: "+62 812-xxxx-xxxx",
    ph_message: "Describe your requirements, coal specifications, or questions...",
    opt1: "Business Partnership & Coal Procurement (Offtaker)",
    opt2: "Vendor & Goods/Services Procurement",
    opt3: "General Inquiry & Corporate Information",
    opt4: "Careers & Local Human Resource Development",
    btn_submit: "Send Message Now",
    err_required: "Please complete all required fields (*) before submitting your message.",
    err_email: "Invalid email format. Example: name@company.com",
    err_generic: "Please complete all required fields (*).",
    ok_title: "Message Sent Successfully!",
    ok_reset: "Send Another Message",
    footer_desc:
      "Integrated coal mining company in Sorong, Southwest Papua. Committed to delivering reliable energy with high safety standards and Papuan environmental stewardship.",
    footer_nav: "Quick Navigation",
    footer_office: "Sorong Operational Office",
    footer_copy: "© 2026 PT Sorong Energi Nusantara. All Rights Reserved.",
    footer_tag: "Good Mining Practice • Sorong, Southwest Papua, Indonesia",
  },
};

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (key: string) => string;
};

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("id");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === "id" ? "en" : "id")), []);

  const t = useCallback(
    (key: string) => translations[lang][key] ?? translations.id[key] ?? key,
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, toggle, t }), [lang, toggle, t]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}

export function useT() {
  return useLang().t;
}

/** Renders a dictionary string that may contain <strong> / <em> markers. */
export function renderRich(str: string, keyPrefix = "r"): ReactNode[] {
  const parts = str.split(/(<strong>|<\/strong>|<em>|<\/em>)/g);
  const out: ReactNode[] = [];
  let strong = false;
  let em = false;
  parts.forEach((part, i) => {
    if (part === "<strong>") strong = true;
    else if (part === "</strong>") strong = false;
    else if (part === "<em>") em = true;
    else if (part === "</em>") em = false;
    else if (part.length) {
      let node: ReactNode = part;
      if (em) node = <em>{node}</em>;
      if (strong) node = <strong>{node}</strong>;
      out.push(<span key={`${keyPrefix}-${i}`}>{node}</span>);
    }
  });
  return out;
}
