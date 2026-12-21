import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CircleUserRound,
  ClipboardList,
  Clock3,
  Layers3,
  MessagesSquare,
  RefreshCcw,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { BrandLogo } from "@/components/brand";
import { SurveyForm } from "@/components/suara-kampus/survey-form";

export const metadata: Metadata = {
  // Preserve historical survey links without advertising the archived campaign.
  robots: { index: false, follow: false },
  title: "Suara Kampus Digital 2026 | DigitalTech",
  description:
    "Bagikan pengalaman dan kebutuhan digital perguruan tinggi melalui Suara Kampus Digital 2026 dan bantu DigitalTech membangun Campus Core berdasarkan masalah nyata kampus.",
  alternates: {
    canonical: "https://digitaltechsolusi.com/suara-kampus",
  },
  openGraph: {
    title: "Suara Kampus Digital 2026 | DigitalTech",
    description:
      "Bagikan pengalaman dan kebutuhan digital perguruan tinggi dan bantu DigitalTech membangun Campus Core berdasarkan masalah nyata kampus.",
    url: "https://digitaltechsolusi.com/suara-kampus",
    siteName: "DigitalTech Solusi Nusantara",
    type: "website",
    images: [
      {
        url: "https://digitaltechsolusi.com/og-digitaltech.png",
        width: 1200,
        height: 630,
        alt: "Suara Kampus Digital 2026 oleh PT DigitalTech Solusi Nusantara",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Suara Kampus Digital 2026 | DigitalTech",
    description: "Bantu DigitalTech memahami kebutuhan nyata digitalisasi perguruan tinggi.",
    images: ["https://digitaltechsolusi.com/og-digitaltech.png"],
  },
};

export const dynamic = "force-dynamic";

const whyCards = [
  {
    title: "Sistem Kampus Semakin Banyak",
    description: "SIAKAD, LMS, assessment, finance, PMB, e-office, dan sistem lain sering berkembang sebagai aplikasi terpisah.",
    icon: Layers3,
  },
  {
    title: "Banyak Proses Masih Manual",
    description: "Data masih dipindahkan, direkap, dan diverifikasi secara berulang oleh berbagai unit.",
    icon: RefreshCcw,
  },
  {
    title: "Pengalaman Setiap Kampus Berbeda",
    description: "Kampus kecil, menengah, besar, negeri, swasta, kesehatan, dan non-kesehatan menghadapi tantangan yang berbeda.",
    icon: Building2,
  },
  {
    title: "Produk Harus Dibangun dari Masalah Nyata",
    description: "Kami ingin memahami masalah terlebih dahulu sebelum menentukan prioritas solusi.",
    icon: MessagesSquare,
  },
];

const audiences = [
  "Rektor / Wakil Rektor",
  "Dekan",
  "Kaprodi",
  "BAAK / Akademik",
  "Unit IT",
  "LPM / SPMI",
  "PMB",
  "Keuangan",
  "Dosen",
  "Tenaga Kependidikan",
  "Mahasiswa",
  "Pengelola Yayasan",
  "Role lainnya di perguruan tinggi",
];

export default function SuaraKampusPage() {
  const storageReady = Boolean(process.env.SUARA_KAMPUS_WEBHOOK_URL);

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-950">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6 lg:px-8" aria-label="Navigasi Suara Kampus">
          <BrandLogo priority compact />
          <div className="hidden items-center gap-7 text-sm font-semibold text-slate-600 lg:flex">
            <a href="#tentang-riset" className="transition hover:text-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">Tentang Riset</a>
            <a href="#peserta" className="transition hover:text-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">Siapa yang Dapat Berpartisipasi</a>
            <a href="/privacy" className="transition hover:text-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">Privacy Notice</a>
          </div>
          <a href="#survey" className="inline-flex h-10 items-center justify-center rounded-xl bg-slate-950 px-4 text-xs font-bold text-white shadow-sm transition hover:bg-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100 sm:h-11 sm:px-5 sm:text-sm">
            Mulai Survei
          </a>
        </nav>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-b from-white via-cyan-50/65 to-slate-50 px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_10%,rgba(6,182,212,0.16),transparent_30%),radial-gradient(circle_at_88%_25%,rgba(79,70,229,0.10),transparent_28%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/85 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-cyan-800 shadow-sm">
              <ClipboardList className="h-4 w-4" /> Riset Pra-Launch Campus Core
            </div>
            <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Suara Kampus Digital 2026</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Bagaimana Seharusnya Platform Digital Kampus Dibangun?
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              DigitalTech Solusi Nusantara sedang melakukan pemetaan kebutuhan digital perguruan tinggi untuk memahami masalah yang benar-benar dihadapi kampus dalam aktivitas akademik dan operasional sehari-hari.
            </p>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600">
              Pandangan Anda akan menjadi salah satu dasar pertimbangan prioritas pengembangan dan validasi kebutuhan Campus Core.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#survey" className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-700 px-6 font-bold text-white shadow-lg shadow-cyan-200 transition hover:-translate-y-0.5 hover:from-cyan-700 hover:to-blue-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">
                Mulai Survei <ArrowRight className="h-5 w-5" />
              </a>
              <div className="inline-flex items-center justify-center gap-2 px-2 text-sm font-semibold text-slate-600">
                <Clock3 className="h-4 w-4 text-cyan-700" /> ±5-7 menit
              </div>
            </div>
            <p className="mt-5 text-sm font-semibold text-slate-500">Data laporan dipublikasikan secara agregat. Anda tidak perlu menjadi pelanggan DigitalTech untuk berpartisipasi.</p>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-r from-cyan-200/50 via-blue-200/30 to-violet-200/40 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white/80 bg-white/85 p-5 shadow-2xl shadow-cyan-100/70 backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-700">Research Snapshot</p>
                  <p className="mt-2 text-xl font-black text-slate-950">Kami sedang mendengarkan kampus</p>
                </div>
                <CircleUserRound className="h-10 w-10 text-cyan-600" />
              </div>
              <div className="mt-5 space-y-3">
                {[
                  "Sistem digital yang digunakan saat ini",
                  "Pekerjaan yang masih dilakukan manual",
                  "Masalah integrasi antar aplikasi",
                  "Prioritas platform kampus ideal",
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-slate-950 text-xs font-black text-cyan-300">0{index + 1}</span>
                    <p className="text-sm font-bold text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <p className="flex items-center gap-2 text-sm font-black text-emerald-900"><ShieldCheck className="h-5 w-5 text-emerald-600" /> Riset kebutuhan, bukan penjualan agresif</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tentang-riset" className="scroll-mt-24 bg-white px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">Mengapa Berpartisipasi</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Mengapa Suara Anda Penting?</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Kami tidak ingin membangun platform kampus berdasarkan asumsi.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-cyan-50/60 p-6 shadow-lg shadow-slate-200/60">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700"><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-5 text-lg font-black text-slate-950">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="peserta" className="scroll-mt-24 border-y border-slate-200 bg-slate-50 px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">Terbuka untuk Civitas Kampus</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Siapa yang Dapat Berpartisipasi?</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Siapa pun yang menjalankan, mendukung, menggunakan, atau mengambil keputusan atas layanan digital perguruan tinggi.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {audiences.map((audience) => (
              <span key={audience} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm">
                <UsersRound className="h-4 w-4 text-cyan-600" /> {audience}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-cyan-50/50 px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">Bagikan Pengalaman Kampus Anda</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Lima Langkah, Sekitar 5-7 Menit</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Jawab sesuai pengalaman Anda. Tidak ada jawaban benar atau salah.</p>
          </div>
          <SurveyForm storageReady={storageReady} />
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <BrandLogo href="/" compact />
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">PT DigitalTech Solusi Nusantara adalah pengendali data untuk campaign ini. Jawaban digunakan untuk riset kebutuhan, pertimbangan pengembangan produk, dan laporan agregat.</p>
            <p className="mt-3 text-sm font-semibold text-slate-600">Email: admin@digitaltechsolusi.com</p>
          </div>
          <div className="flex flex-col gap-3 text-sm font-semibold text-slate-600 sm:flex-row">
            <Link href="/" className="transition hover:text-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">Kembali ke DigitalTech</Link>
            <Link href="/privacy" className="transition hover:text-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">Privacy Notice</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
