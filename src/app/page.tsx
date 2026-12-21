"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { BrandLogo, WhatsAppIcon } from "@/components/brand";
import { campusTiers, assessTiers, priceLabel } from "@/lib/pricing-preview";
import { campusCoreScenarioModules, campusCoreScenarioNotice, readyCampusModules, roadmapCampusModules } from "@/lib/campus-core-marketing-preview";
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Check,
  ClipboardCheck,
  CloudCog,
  GraduationCap,
  LockKeyhole,
  Menu,
  MonitorSmartphone,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TabletSmartphone,
  UsersRound,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ProductId = "cbt" | "osce" | "tutor";

type NavItem = {
  label: string;
  href: string;
};

type EcosystemCard = {
  id: string;
  name: string;
  subheading: string;
  description: string;
  modules: string[];
  badge: string;
  cta: string;
  href: string;
  icon: LucideIcon;
  accent: string;
};

type AssessProduct = {
  id: ProductId;
  name: string;
  description: string;
  features: string[];
  screenshot: {
    title: string;
    src: string;
    alt: string;
  };
  demoUrl: string;
  icon: LucideIcon;
  accent: string;
};

type DemoFormState = {
  name: string;
  institution: string;
  role: string;
  whatsapp: string;
  email: string;
  interest: string;
};

const whatsappPhone = "628139788650";
const officialEmail = "admin@digitaltechsolusi.com";
const cbtDemoUrl = "https://cbt.digitaltechsolusi.com";
const osceDemoUrl = "https://osce.digitaltechsolusi.com";
const tutorDemoUrl = "https://tutor.digitaltechsolusi.com";
const campusCoreLoginUrl = "https://campuscore.digitaltechsolusi.com/";
const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
  "Halo PT DigitalTech Solusi Nusantara, saya ingin berdiskusi mengenai Campus Core, Assess Suite, atau Suara Kampus Digital 2026."
)}`;

const navItems: NavItem[] = [
  { label: "Produk", href: "#produk" },
  { label: "Campus Core", href: "#campus-core" },
  { label: "Assess Suite", href: "#assess-suite" },
  { label: "Harga", href: "/pricing" },
  { label: "Insights", href: "/suara-kampus" },
  { label: "Tentang Kami", href: "#tentang" },
];

const mobileQuickNavItems: NavItem[] = [
  { label: "Produk", href: "#produk" },
  { label: "Campus", href: "#campus-core" },
  { label: "Assess", href: "#assess-suite" },
  { label: "Harga", href: "/pricing" },
  { label: "Insights", href: "/suara-kampus" },
];

const campusModuleIcons = {
  quality: ShieldCheck,
  siakad: GraduationCap,
  office: PackageCheck,
  assess: ClipboardCheck,
  lms: BookOpenCheck,
  finance: BarChart3,
  admission: UsersRound,
  student: MonitorSmartphone,
};

const ecosystems: EcosystemCard[] = [
  {
    id: "campus-core",
    name: "Campus Core",
    subheading: "Integrated University Platform",
    description:
      "Empat modul inti untuk memulai digitalisasi institusi: penjaminan mutu, akademik, administrasi, dan asesmen. Modul lainnya dikembangkan secara bertahap.",
    modules: campusCoreScenarioModules.map((module) => module.name),
    badge: "4 MODUL SIAP IMPLEMENTASI",
    cta: "Jelajahi Campus Core",
    href: "/campus-core",
    icon: GraduationCap,
    accent: "from-cyan-500 to-blue-600",
  },
  {
    id: "assess-suite",
    name: "Assess Suite",
    subheading: "Digital Assessment Platform",
    description:
      "Platform asesmen digital untuk membantu institusi menjalankan evaluasi akademik secara lebih terstruktur, efisien, dan terdokumentasi.",
    modules: ["CBT Assess", "OSCE Assess", "Tutor Assess"],
    badge: "AVAILABLE NOW",
    cta: "Jelajahi Assess Suite",
    href: "/assess-suite",
    icon: ClipboardCheck,
    accent: "from-violet-500 to-cyan-500",
  },
];

const problemCards = [
  {
    title: "Data Diinput Berulang",
    description:
      "Mahasiswa, dosen, kelas, dan mata kuliah sering harus dimasukkan kembali ke aplikasi yang berbeda.",
    icon: BarChart3,
  },
  {
    title: "Banyak Login",
    description: "Mahasiswa dan dosen harus berpindah dari satu platform ke platform lainnya.",
    icon: LockKeyhole,
  },
  {
    title: "Proses Tidak Terhubung",
    description:
      "KRS, LMS, assessment, nilai, surat, dan layanan akademik berjalan sebagai proses terpisah.",
    icon: CloudCog,
  },
  {
    title: "Sulit Mendapatkan Satu Gambaran Utuh",
    description:
      "Data tersedia tetapi tersebar di banyak sistem dan sulit digunakan sebagai informasi institusi.",
    icon: MonitorSmartphone,
  },
];

const academicJourney = [
  "PMB",
  "Student Master",
  "KRS",
  "Kelas Perkuliahan",
  "LMS",
  "Assessment",
  "Nilai",
  "KHS & Transkrip",
];

const serviceJourney = [
  "Student Platform",
  "Pengajuan Layanan",
  "E-Office",
  "Verifikasi & Approval",
  "Dokumen Resmi",
];

const suaraKampusAudiences = [
  "Pimpinan Perguruan Tinggi",
  "Dekan & Kaprodi",
  "BAAK / Administrasi Akademik",
  "Unit Teknologi Informasi",
  "LPM / Penjaminan Mutu",
  "PMB",
  "Keuangan",
  "Dosen",
  "Tenaga Kependidikan",
  "Mahasiswa",
];

const suaraKampusTopics = [
  "sistem digital yang digunakan saat ini",
  "pekerjaan yang masih dilakukan manual",
  "masalah integrasi antar aplikasi",
  "kebutuhan SIAKAD, LMS, assessment, dan E-Office",
  "pengalaman menggunakan platform/vendor saat ini",
  "platform kampus yang sebenarnya dibutuhkan",
];

const assessProducts: AssessProduct[] = [
  {
    id: "cbt",
    name: "CBT Assess",
    description:
      "Bank soal, Word AI Import, ujian online, monitoring real-time, analisis butir, dan laporan hasil.",
    features: [
      "Word AI Import",
      "Bank soal terstruktur",
      "Monitoring ujian",
      "Analisis butir",
      "Export laporan",
    ],
    screenshot: {
      title: "Impor Soal Word Berbasis AI",
      src: "/screenshots/cbt/cbt-word-ai-preview.png",
      alt: "CBT Assess impor soal Word berbasis AI screenshot",
    },
    demoUrl: cbtDemoUrl,
    icon: ClipboardCheck,
    accent: "from-cyan-500 to-blue-600",
  },
  {
    id: "osce",
    name: "OSCE Assess",
    description:
      "Pengelolaan sesi, station, penguji, rubrik digital, penilaian langsung, dan rekap hasil OSCE.",
    features: [
      "Setting sesi",
      "Station OSCE",
      "Rubrik digital",
      "Penilaian penguji",
      "Rekap hasil",
    ],
    screenshot: {
      title: "Form Penguji OSCE",
      src: "/screenshots/osce/osce-form-penguji.png",
      alt: "OSCE Assess form penguji screenshot",
    },
    demoUrl: osceDemoUrl,
    icon: Stethoscope,
    accent: "from-emerald-500 to-teal-600",
  },
  {
    id: "tutor",
    name: "Tutor Assess",
    description:
      "Penilaian tutorial/PBL menggunakan rubrik terstruktur, catatan tutor, dan rekap nilai.",
    features: [
      "Tutorial I & II",
      "Rubrik tutor",
      "Simpan draft",
      "Submit final",
      "Rekap nilai",
    ],
    screenshot: {
      title: "Form Penilaian Tutorial",
      src: "/screenshots/tutor/tutor-form-penilaian-2.png",
      alt: "Tutor Assess form penilaian tutorial screenshot",
    },
    demoUrl: tutorDemoUrl,
    icon: BookOpenCheck,
    accent: "from-violet-500 to-blue-600",
  },
];

const platformPrinciples = [
  {
    title: "Single Source of Truth",
    description:
      "Data master digunakan bersama tanpa membuat sumber data baru yang saling bertentangan.",
    icon: PackageCheck,
  },
  {
    title: "Role-Based Access",
    description: "Akses disesuaikan dengan tanggung jawab pengguna.",
    icon: UsersRound,
  },
  {
    title: "Tenant Isolation",
    description: "Data setiap institusi dirancang terisolasi dari institusi lainnya.",
    icon: ShieldCheck,
  },
  {
    title: "Auditability",
    description: "Aktivitas penting sistem dapat ditelusuri.",
    icon: ClipboardCheck,
  },
  {
    title: "Integrated by Design",
    description:
      "Modul dirancang berbagi data melalui domain ownership dan integration contract yang jelas.",
    icon: CloudCog,
  },
];

const implementationSteps = [
  ["01", "Discovery", "Memahami proses dan kebutuhan institusi."],
  ["02", "Demo & Solution Mapping", "Memetakan kebutuhan terhadap produk dan workflow DigitalTech."],
  ["03", "Pilot & UAT", "Institusi mencoba workflow pada lingkungan pengujian sebelum production."],
  ["04", "Migration & Configuration", "Data, role, struktur organisasi, dan konfigurasi institusi disiapkan."],
  ["05", "Production Go-Live", "Platform diaktifkan untuk operasional institusi dengan pendampingan implementasi."],
];

const companyHighlights = [
  ["Legal entity", "PT DigitalTech Solusi Nusantara"],
  ["Fokus", "Education Technology Company"],
  ["Ekosistem", "Campus Core dan DigitalTech Assess Suite"],
  ["Status Campus Core", "4 modul siap implementasi (skenario preview)"],
  ["Assess Suite", "Available Now"],
  ["Kontak resmi", `WhatsApp: 0813-9788-650 | Email: ${officialEmail}`],
];

const interestOptions = [
  "Campus Core — Demo 4 Modul",
  "Campus Quality / SPMI",
  "Campus SIAKAD",
  "Campus Office / E-Office",
  "Campus Assess / Assessment",
  "Campus Core Early Access",
  "DigitalTech Assess Suite",
  "CBT Assess",
  "OSCE Assess",
  "Tutor Assess",
  "Suara Kampus Digital 2026",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      variants={fadeUp}
      className={align === "center" ? "mx-auto mb-12 max-w-3xl text-center" : "mb-12 max-w-3xl"}
    >
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-600">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">{description}</p>
    </motion.div>
  );
}

function HeroMockup() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
      variants={fadeUp}
      className="relative min-w-0"
    >
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-cyan-200/50 via-blue-200/35 to-violet-200/40 blur-3xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 p-4 shadow-2xl shadow-cyan-100/70 backdrop-blur-xl sm:p-5">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <span className="rounded-full border border-cyan-100 bg-cyan-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-cyan-700">
            Contoh Peta Ekosistem
          </span>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="rounded-3xl border border-slate-200 bg-slate-950 p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Campus Core</p>
            <h3 className="mt-3 text-2xl font-black leading-tight">Integrated University Platform</h3>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Mulai implementasi dari empat modul inti, sesuai kebutuhan institusi.
            </p>
            <div className="mt-5 grid gap-2">
              {readyCampusModules.map((module) => {
                const Icon = campusModuleIcons[module.key];
                return (
                  <div key={module.key} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-3 py-3">
                    <Icon className="h-5 w-5 flex-none text-cyan-300" aria-hidden="true" />
                    <span className="min-w-0 flex-1 text-sm font-semibold">{module.label}</span>
                    <Check className="h-4 w-4 flex-none text-emerald-300" aria-label="Siap implementasi dalam skenario" />
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-xs leading-5 text-emerald-300">4 modul siap implementasi · skenario preview</p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-5">
              <p className="text-xs font-black uppercase tracking-wide text-cyan-700">Assess Suite</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {assessProducts.map((product) => {
                  const Icon = product.icon;

                  return (
                    <div key={product.id} className="rounded-2xl border border-white bg-white/85 p-4 shadow-sm">
                      <Icon className="h-5 w-5 text-cyan-600" />
                      <p className="mt-3 text-sm font-black text-slate-950">{product.name}</p>
                      <p className="mt-1 text-xs font-semibold text-slate-500">Available Now</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-wide text-slate-500">Visi Integrasi Ekosistem</p>
                  <p className="mt-1 text-lg font-black text-slate-950">Satu data, banyak proses</p>
                </div>
                <TabletSmartphone className="h-10 w-10 text-cyan-600" />
              </div>
              <div className="mt-5 grid gap-2">
                {["PMB ke Student Master", "LMS ke Assessment", "Nilai ke KHS", "Layanan ke E-Office"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700">
                    <ArrowRight className="h-4 w-4 text-cyan-600" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function JourneyFlow({ items }: { items: string[] }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {items.map((item, index) => (
        <div key={item} className="flex min-w-[150px] items-center gap-3">
          <div className="flex min-h-20 flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-black text-slate-800 shadow-sm">
            {item}
          </div>
          {index < items.length - 1 ? <ArrowRight className="h-5 w-5 flex-none text-cyan-500" /> : null}
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [demoForm, setDemoForm] = useState<DemoFormState>({
    name: "",
    institution: "",
    role: "",
    whatsapp: "",
    email: "",
    interest: "Campus Core — Demo 4 Modul",
  });
  const [formError, setFormError] = useState("");

  const updateDemoField = (name: keyof DemoFormState, value: string) => {
    setDemoForm((current) => ({ ...current, [name]: value }));
    setFormError("");
  };

  const submitDemoRequest = () => {
    const name = demoForm.name.trim();
    const institution = demoForm.institution.trim();
    const whatsapp = demoForm.whatsapp.trim();

    if (!name || !institution || !whatsapp) {
      setFormError("Mohon lengkapi Nama, Institusi, dan Nomor WhatsApp terlebih dahulu.");
      return;
    }

    const message = [
      "Halo PT DigitalTech Solusi Nusantara, saya ingin berdiskusi.",
      "",
      `Nama: ${name}`,
      `Institusi: ${institution}`,
      `Peran/Jabatan: ${demoForm.role.trim() || "-"}`,
      `Nomor WhatsApp: ${whatsapp}`,
      `Email: ${demoForm.email.trim() || "-"}`,
      `Minat: ${demoForm.interest}`,
      "",
      "Kebutuhan:",
      "Saya ingin mendapatkan informasi dan demo produk atau modul yang saya pilih.",
      "",
      "Mohon informasi jadwal diskusi yang tersedia. Terima kasih.",
    ].join("\n");

    window.open(`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main id="home" className="min-h-screen overflow-hidden bg-slate-50 pt-[128px] text-slate-950 xl:pt-0">
      <header className="fixed left-0 right-0 top-0 z-[60] border-b border-slate-200/70 bg-white/90 backdrop-blur-xl xl:sticky xl:left-auto xl:right-auto xl:z-50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6 xl:px-8">
          <BrandLogo href="#home" priority />

          <div className="hidden items-center gap-4 xl:flex 2xl:gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-slate-600 transition hover:text-cyan-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 xl:flex">
            <a
              href={campusCoreLoginUrl}
              className="rounded-lg px-3 py-3 text-sm font-bold 2xl:px-5 text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
            >
              Login
            </a>
            <a
              href="/suara-kampus"
              className="rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-3 text-sm font-bold 2xl:px-5 text-cyan-800 shadow-sm transition hover:bg-cyan-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
            >
              Suara Kampus 2026
            </a>
            <a
              href="#demo"
              className="rounded-lg bg-[#0F172A] px-3 py-3 text-sm font-bold 2xl:px-5 text-white shadow-lg shadow-slate-300/70 transition hover:bg-cyan-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
            >
              Jadwalkan Demo
            </a>
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-950 shadow-sm transition hover:border-cyan-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100 xl:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        <nav className="border-t border-slate-200/70 bg-white/90 backdrop-blur-xl xl:hidden" aria-label="Navigasi cepat mobile">
          <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 py-1.5 sm:px-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {mobileQuickNavItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex h-8 min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-full px-1 text-[11px] font-medium sm:px-2 sm:text-xs text-slate-600 transition hover:bg-cyan-50 hover:text-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {isMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative z-[80] mx-5 mb-4 rounded-xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/80 xl:hidden"
          >
            {[...navItems, { label: "Login", href: campusCoreLoginUrl }, { label: "Jadwalkan Demo", href: "#demo" }].map((item) => (
              <a
                key={`${item.label}-${item.href}`}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-cyan-50 hover:text-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
              >
                {item.label}
                <ArrowRight className="h-4 w-4 text-cyan-600" />
              </a>
            ))}
          </motion.div>
        ) : null}
      </header>

      <section className="relative overflow-hidden bg-gradient-to-b from-white via-cyan-50/65 to-slate-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(6,182,212,0.16),transparent_30%),radial-gradient(circle_at_88%_18%,rgba(37,99,235,0.14),transparent_28%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-6 sm:pt-18 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:pb-28 lg:pt-24">
          <motion.div initial="hidden" animate="visible" transition={{ duration: 0.65, ease: "easeOut" }} variants={fadeUp}>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-wide text-cyan-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              Campus Core — 4 Modul Siap Implementasi
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-slate-500">PT DigitalTech Solusi Nusantara</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-slate-950 max-[420px]:text-[2.55rem] sm:text-5xl lg:text-[4.25rem]">
              Satu Ekosistem Digital untuk{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Kampus yang Lebih Terhubung
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              DigitalTech membantu perguruan tinggi menata penjaminan mutu, akademik, administrasi, dan asesmen dalam satu ekosistem Campus Core, dilengkapi DigitalTech Assess Suite.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {readyCampusModules.map((module) => (
                <span key={module.key} className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {module.label}
                </span>
              ))}
            </div>
            <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
              {campusCoreScenarioNotice}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#demo"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 font-bold text-white shadow-lg shadow-slate-300/80 transition-all hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
              >
                Jadwalkan Demo
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#produk"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 font-bold text-slate-950 shadow-sm transition hover:border-cyan-300 hover:bg-cyan-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
              >
                Jelajahi Produk DigitalTech
              </a>
            </div>
          </motion.div>

          <HeroMockup />
        </div>
      </section>

      <section id="produk" className="scroll-mt-36 bg-white px-5 py-20 sm:px-6 xl:scroll-mt-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Produk DigitalTech"
            title="Dua Ekosistem. Satu Visi DigitalTech."
            description="Pilih Campus Core untuk pengelolaan kampus atau Assess Suite untuk kebutuhan asesmen digital tanpa harus mengadopsi seluruh ekosistem sekaligus."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {ecosystems.map((ecosystem, index) => {
              const Icon = ecosystem.icon;

              return (
                <motion.article
                  id={ecosystem.id}
                  key={ecosystem.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.08, duration: 0.55, ease: "easeOut" }}
                  variants={fadeUp}
                  className="scroll-mt-36 overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-cyan-50/70 p-6 shadow-xl shadow-slate-200/70 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${ecosystem.accent} text-white shadow-lg shadow-cyan-100`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="rounded-full border border-cyan-200 bg-white px-3 py-1.5 text-xs font-black uppercase tracking-wide text-cyan-700">
                      {ecosystem.badge}
                    </span>
                  </div>
                  <h2 className="mt-7 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">{ecosystem.name}</h2>
                  <p className="mt-2 text-sm font-black uppercase tracking-[0.16em] text-slate-500">{ecosystem.subheading}</p>
                  <p className="mt-5 text-lg leading-8 text-slate-600">{ecosystem.description}</p>
                  {ecosystem.id === "campus-core" ? (
                    <div className="mt-7">
                      <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Siap implementasi · skenario preview</p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {readyCampusModules.map((module) => {
                          const ModuleIcon = campusModuleIcons[module.key];
                          return (
                            <div key={module.key} className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
                              <div className="flex items-center justify-between gap-2">
                                <ModuleIcon className="h-5 w-5 text-cyan-700" aria-hidden="true" />
                                <Check className="h-4 w-4 text-emerald-600" aria-label="Siap implementasi dalam skenario" />
                              </div>
                              <p className="mt-2 font-bold text-slate-950">{module.label}</p>
                              <p className="mt-1 text-xs leading-5 text-slate-600">{module.detail}</p>
                            </div>
                          );
                        })}
                      </div>
                      <p className="mt-5 text-xs font-bold uppercase tracking-wide text-slate-500">Roadmap pengembangan</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {roadmapCampusModules.map((module) => (
                          <span key={module.key} className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">{module.label}</span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      {ecosystem.modules.map((module) => (
                        <div key={module} className="flex items-center gap-3 rounded-2xl border border-white bg-white/85 px-4 py-3 text-sm font-black text-slate-700 shadow-sm">
                          <Check className="h-4 w-4 flex-none text-cyan-600" />
                          {module}
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={ecosystem.href}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 text-sm font-black text-white shadow-lg shadow-slate-300/70 transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
                    >
                      {ecosystem.cta}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href="#demo"
                      className="inline-flex h-12 items-center justify-center rounded-2xl border border-cyan-200 bg-white px-5 text-sm font-black text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-cyan-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
                    >
                      Jadwalkan Demo
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="harga" className="scroll-mt-36 bg-[#07101e] px-5 py-16 text-white sm:px-6 lg:px-8 xl:scroll-mt-24">
        <div className="relative isolate mx-auto grid max-w-7xl gap-7 overflow-hidden rounded-[2rem] border border-cyan-500/30 bg-gradient-to-br from-[#0c273c] via-[#102039] to-[#0e182a] p-6 shadow-2xl sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: "radial-gradient(circle at 5% 0%,rgba(34,211,238,.25),transparent 44%),radial-gradient(circle at 100% 100%,rgba(37,99,235,.28),transparent 46%)" }} />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Paket Berlangganan</p>
            <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl">Pilih solusi sesuai kebutuhan dan skala kampus.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">Harga bulanan yang transparan dan kalkulator interaktif untuk Campus Core maupun DigitalTech Assess Suite. Bayar tahunan, gunakan 12 bulan dengan pembayaran 11 bulan.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="/pricing" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200">Lihat Paket & Kalkulator Harga <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
              <a href="#demo" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-500 px-5 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200">Jadwalkan Demo</a>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-400">Tarif dalam skenario preview, belum merupakan penawaran resmi.</p>
          </div>
          <div className="grid gap-3">
            <div className="rounded-2xl border border-cyan-400/40 bg-[#0b1a2d]/90 p-5">
              <p className="text-sm font-semibold text-cyan-200">Campus Integrated</p>
              <p className="mt-2 text-xs text-slate-300">SPMI · SIAKAD · E-Office · Assessment</p>
              <p className="mt-4 text-xs text-slate-400">Mulai dari</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-3xl">{priceLabel(campusTiers[0].integrated,"monthly")} <span className="text-sm font-medium text-slate-300">/ bulan</span></p>
              <p className="mt-1 text-xs text-slate-400">1–500 mahasiswa aktif</p>
            </div>
            <div className="rounded-2xl border border-slate-600/70 bg-[#0b1a2d]/90 p-5">
              <p className="text-sm font-semibold text-cyan-200">Medical Assessment Suite</p>
              <p className="mt-2 text-xs text-slate-300">CBT · OSCE · Tutor Assess</p>
              <p className="mt-4 text-xs text-slate-400">Mulai dari</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-3xl">{priceLabel(assessTiers[0].suite,"monthly")} <span className="text-sm font-medium text-slate-300">/ bulan</span></p>
              <p className="mt-1 text-xs text-slate-400">1–500 peserta aktif</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Masalah Kampus"
            title="Kampus Tidak Membutuhkan Lebih Banyak Aplikasi. Kampus Membutuhkan Aplikasi yang Saling Terhubung."
            description="Transformasi digital menjadi lebih sulit ketika setiap proses berjalan sendiri dan data kampus tersebar di banyak tempat."
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {problemCards.map((problem, index) => {
              const Icon = problem.icon;

              return (
                <motion.article
                  key={problem.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.05, duration: 0.45, ease: "easeOut" }}
                  variants={fadeUp}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/70"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 ring-1 ring-cyan-100">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-slate-950">{problem.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{problem.description}</p>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-8 rounded-3xl border border-cyan-100 bg-gradient-to-r from-cyan-50 via-white to-blue-50 p-6 text-center shadow-sm">
            <p className="text-lg font-bold leading-8 text-slate-800">
              Campus Core dikembangkan untuk menghubungkan proses-proses tersebut melalui satu sumber data dan
              integrasi lintas modul.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Integrated Journey"
            title="Dari Satu Data ke Seluruh Perjalanan Akademik"
            description="Gambaran alur ekosistem, termasuk modul roadmap. Data tidak seharusnya dibuat ulang hanya karena proses berpindah modul."
          />

          <div className="space-y-8 rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white via-cyan-50/40 to-slate-50 p-5 shadow-xl shadow-slate-200/70 sm:p-8">
            <div>
              <p className="mb-4 text-sm font-black uppercase tracking-wide text-cyan-700">Alur akademik</p>
              <JourneyFlow items={academicJourney} />
            </div>
            <div>
              <p className="mb-4 text-sm font-black uppercase tracking-wide text-violet-700">Alur layanan mahasiswa</p>
              <JourneyFlow items={serviceJourney} />
            </div>
            <p className="rounded-2xl bg-slate-950 px-5 py-4 text-center text-base font-black text-white">
              Data tidak seharusnya dibuat ulang hanya karena proses berpindah modul.
            </p>
          </div>
        </div>
      </section>

      <section id="suara-kampus" className="scroll-mt-36 border-y border-slate-200 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-5 py-20 text-white sm:px-6 xl:scroll-mt-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            variants={fadeUp}
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Suara Kampus Digital 2026</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Kami Tidak Ingin Membangun Campus Core Berdasarkan Asumsi
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Pengalaman orang-orang yang menjalankan perguruan tinggi setiap hari membantu kami menyempurnakan modul Campus Core dan menentukan prioritas pengembangan berikutnya.
            </p>
            <div className="mt-6 rounded-3xl border border-cyan-300/30 bg-white/10 p-5 backdrop-blur">
              <p className="font-black text-cyan-100">
                Anda tidak perlu menjadi pelanggan DigitalTech. Kami tetap ingin mendengar pengalaman Anda.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/suara-kampus"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-white px-6 font-black text-slate-950 shadow-lg shadow-cyan-900/30 transition hover:-translate-y-0.5 hover:bg-cyan-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200"
              >
                Bagikan Pengalaman Kampus Anda
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#produk"
                className="inline-flex h-14 items-center justify-center rounded-2xl border border-white/20 px-6 font-black text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200"
              >
                Lihat Ekosistem DigitalTech
              </a>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            variants={fadeUp}
            className="grid gap-5"
          >
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
              <p className="text-sm font-black uppercase tracking-wide text-cyan-200">Kami ingin mendengar dari</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {suaraKampusAudiences.map((audience) => (
                  <span key={audience} className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-slate-100">
                    {audience}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
              <p className="text-sm font-black uppercase tracking-wide text-cyan-200">Topik yang ingin dipahami</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {suaraKampusTopics.map((topic) => (
                  <div key={topic} className="flex items-start gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold leading-6 text-slate-100">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-cyan-300" />
                    {topic}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="assess-suite" className="scroll-mt-36 bg-white px-5 py-20 sm:px-6 xl:scroll-mt-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Assess Suite — Available Now"
            title="Digital Assessment Platform yang Sudah Siap Digunakan"
            description="DigitalTech Assess Suite tetap menjadi kekuatan existing untuk CBT Assess, OSCE Assess, dan Tutor Assess."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {assessProducts.map((product, index) => {
              const Icon = product.icon;

              return (
                <motion.article
                  key={product.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ delay: index * 0.06, duration: 0.5, ease: "easeOut" }}
                  variants={fadeUp}
                  className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-cyan-50/50 p-5 shadow-sm shadow-slate-200/70 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-100/70"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
                    <Image
                      src={product.screenshot.src}
                      alt={product.screenshot.alt}
                      fill
                      sizes="(min-width: 1024px) 380px, 100vw"
                      className="object-contain object-top"
                    />
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accent} text-white shadow-lg shadow-cyan-100`}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-2xl font-black text-slate-950">{product.name}</h3>
                      <p className="text-xs font-black uppercase tracking-wide text-cyan-600">{product.screenshot.title}</p>
                    </div>
                  </div>
                  <p className="mt-4 leading-7 text-slate-600">{product.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.features.map((feature) => (
                      <span key={feature} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <a
                    href={product.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 text-sm font-black text-white transition hover:bg-cyan-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
                  >
                    Lihat Demo {product.name}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="fitur" className="scroll-mt-36 border-y border-slate-200 bg-slate-50 px-5 py-20 sm:px-6 xl:scroll-mt-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Platform Principles"
            title="Dibangun untuk Sistem Institusi"
            description="Prinsip desain DigitalTech diarahkan untuk kebutuhan operasional perguruan tinggi yang membutuhkan tata kelola data, akses, dan proses yang jelas."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {platformPrinciples.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.article
                  key={principle.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.04, duration: 0.45, ease: "easeOut" }}
                  variants={fadeUp}
                  className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/70"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 ring-1 ring-cyan-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-black text-slate-950">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{principle.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Implementation Journey"
            title="Dari Demo sampai Go-Live"
            description="Kami memulai dari pemahaman proses institusi, bukan dari asumsi produk yang dipaksakan."
          />

          <div className="grid gap-4 lg:grid-cols-5">
            {implementationSteps.map(([number, title, description], index) => (
              <motion.article
                key={title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.05, duration: 0.45, ease: "easeOut" }}
                variants={fadeUp}
                className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-cyan-50/50 p-5 shadow-sm shadow-slate-200/70"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-sm font-black text-white">
                  {number}
                </span>
                <h3 className="mt-5 text-lg font-black text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="tentang" className="scroll-mt-36 xl:scroll-mt-24 border-y border-slate-200 bg-slate-50 px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            variants={fadeUp}
          >
            <p className="text-sm font-bold uppercase tracking-wide text-cyan-600">Tentang Kami</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              PT DigitalTech Solusi Nusantara
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              PT DigitalTech Solusi Nusantara adalah perusahaan teknologi pendidikan yang mengembangkan ekosistem
              platform kampus dan asesmen digital untuk membantu institusi menjalankan proses akademik, pembelajaran,
              administrasi, dan evaluasi secara lebih terhubung.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Dalam skenario ini, Campus Core memulai implementasi dengan SPMI, SIAKAD, E-Office, dan Assessment.
              DigitalTech Assess Suite tetap tersedia untuk kebutuhan CBT, OSCE, dan penilaian tutorial/PBL.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            variants={fadeUp}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/70 sm:p-8"
          >
            <div className="grid gap-3">
              {companyHighlights.map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-2 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:grid-cols-[150px_1fr] sm:items-center"
                >
                  <p className="text-xs font-black uppercase tracking-wide text-cyan-600">{label}</p>
                  <p className="font-bold text-slate-800">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="demo" className="scroll-mt-36 xl:scroll-mt-24 bg-white px-5 py-20 pb-28 sm:px-6 sm:pb-24 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          variants={fadeUp}
          className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-cyan-100 bg-gradient-to-br from-cyan-50 via-white to-blue-50 shadow-2xl shadow-cyan-100/70"
        >
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:p-10">
            <div>
              <p className="text-sm font-bold uppercase text-cyan-600">Konsultasi & Demo</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Diskusikan Solusi Digital untuk Kampus Anda
              </h2>
              <p className="mt-4 max-w-3xl leading-8 text-slate-600">
                Pilih modul Campus Core atau produk Assess Suite yang ingin Anda lihat. Tim DigitalTech akan membahas kebutuhan institusi dan pilihan implementasi yang relevan.
              </p>

              <div className="mt-7 grid gap-3">
                {["Diskusi kebutuhan institusi", "Demo produk yang relevan", "Pemetaan opsi implementasi"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-cyan-100 bg-white/80 px-4 py-3 text-sm font-black text-slate-700 shadow-sm">
                    <Check className="h-4 w-4 text-cyan-600" />
                    {item}
                  </div>
                ))}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-2xl border border-green-200 bg-white px-5 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-green-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp: 0813-9788-650
              </a>
              <a
                href={`mailto:${officialEmail}`}
                className="mt-3 inline-flex items-center gap-2 rounded-2xl border border-cyan-100 bg-white px-5 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-cyan-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
              >
                Email: {officialEmail}
              </a>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                submitDemoRequest();
              }}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/70 sm:p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="text-sm font-bold text-slate-700">Nama *</span>
                  <input
                    type="text"
                    value={demoForm.name}
                    onChange={(event) => updateDemoField("name", event.target.value)}
                    placeholder="Nama lengkap"
                    className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </label>
                <label>
                  <span className="text-sm font-bold text-slate-700">Institusi *</span>
                  <input
                    type="text"
                    value={demoForm.institution}
                    onChange={(event) => updateDemoField("institution", event.target.value)}
                    placeholder="Nama institusi"
                    className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </label>
                <label>
                  <span className="text-sm font-bold text-slate-700">Peran/Jabatan</span>
                  <input
                    type="text"
                    value={demoForm.role}
                    onChange={(event) => updateDemoField("role", event.target.value)}
                    placeholder="Dekan, Kaprodi, IT, BAAK, dosen"
                    className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </label>
                <label>
                  <span className="text-sm font-bold text-slate-700">Nomor WhatsApp *</span>
                  <input
                    type="text"
                    value={demoForm.whatsapp}
                    onChange={(event) => updateDemoField("whatsapp", event.target.value)}
                    placeholder="0813-9788-650"
                    className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </label>
                <label className="sm:col-span-2">
                  <span className="text-sm font-bold text-slate-700">Email</span>
                  <input
                    type="email"
                    value={demoForm.email}
                    onChange={(event) => updateDemoField("email", event.target.value)}
                    placeholder="nama@institusi.ac.id"
                    className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </label>
                <label className="sm:col-span-2">
                  <span className="text-sm font-bold text-slate-700">Minat diskusi</span>
                  <select
                    value={demoForm.interest}
                    onChange={(event) => updateDemoField("interest", event.target.value)}
                    className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-950 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  >
                    {interestOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {formError ? (
                <p className="mt-4 rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600">
                  {formError}
                </p>
              ) : null}

              <button
                type="submit"
                className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 font-black text-white shadow-lg shadow-cyan-200/70 transition-all hover:-translate-y-0.5 hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
              >
                Ajukan Jadwal via WhatsApp
                <ArrowRight className="h-5 w-5" />
              </button>
              <p className="mt-3 text-center text-xs leading-5 text-slate-500">
                WhatsApp akan terbuka dengan pesan yang telah diisi. Kirim pesan tersebut untuk melanjutkan permintaan jadwal.
              </p>
            </form>
          </div>
        </motion.div>
      </section>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Request demo via WhatsApp"
        className="fixed bottom-3 right-3 z-50 inline-flex h-10 max-w-[calc(100vw-1.5rem)] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#25D366] to-teal-500 px-3 text-xs font-black text-white shadow-2xl shadow-green-200/70 transition-all hover:-translate-y-1 hover:from-green-500 hover:to-teal-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-100 sm:bottom-8 sm:right-8 sm:h-14 sm:px-5 sm:text-sm"
      >
        <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5" />
        <span>Request Demo</span>
      </a>

      <footer className="border-t border-slate-200 bg-white px-5 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <BrandLogo href="#home" />
            <p className="mt-4 text-sm font-semibold text-slate-600">
              Education Technology • Campus Platform • Digital Assessment
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp Demo: 0813-9788-650
            </a>
            <a
              href={`mailto:${officialEmail}`}
              className="mt-2 block text-sm font-semibold text-slate-600 transition hover:text-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
            >
              Email: {officialEmail}
            </a>
          </div>

          <div className="flex flex-col gap-4 text-sm font-semibold text-slate-600 sm:flex-row sm:items-center">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-cyan-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-200 pt-6 text-sm text-slate-500">
          &copy; 2026 PT DigitalTech Solusi Nusantara. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
