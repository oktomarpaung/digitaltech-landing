import type { Metadata } from "next";
import Link from "next/link";
import { campusCoreScenarioModules, campusCoreScenarioNotice } from "@/lib/campus-core-marketing-preview";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  Building2,
  ChartNoAxesCombined,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  LockKeyhole,
  Network,
  School,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";
import {
  JourneyFlow,
  ProductPageFooter,
  ProductPageHeader,
  ProductSectionHeading,
} from "@/components/products/product-page-shell";

export const metadata: Metadata = {
  title: "Campus Core | Integrated University Platform | DigitalTech",
  description:
    "Preview skenario Campus Core: platform perguruan tinggi dengan empat modul yang diasumsikan siap implementasi — SPMI, SIAKAD, E-Office, dan Assessment.",
  alternates: { canonical: "https://digitaltechsolusi.com/campus-core" },
  openGraph: {
    title: "Campus Core | Integrated University Platform",
    description:
      "Preview skenario empat modul inti Campus Core untuk pengelolaan mutu, akademik, administrasi, dan asesmen.",
    url: "https://digitaltechsolusi.com/campus-core",
    siteName: "DigitalTech Solusi Nusantara",
    type: "website",
    images: [{ url: "/og-digitaltech.png", width: 1200, height: 630, alt: "DigitalTech Campus Core" }],
  },
};

const moduleIcons = {
  quality: BadgeCheck,
  siakad: GraduationCap,
  office: FileCheck2,
  assess: ClipboardCheck,
  lms: BookOpenCheck,
  finance: Landmark,
  admission: School,
  student: UsersRound,
};

const modules = campusCoreScenarioModules.map((module) => ({ ...module, icon: moduleIcons[module.key] }));
const readyModules = modules.filter((module) => module.ready);
const roadmapModules = modules.filter((module) => !module.ready);

const problems = [
  ["Data Diinput Berulang", "Data mahasiswa, dosen, kelas, dan mata kuliah sering dibuat kembali pada aplikasi berbeda."],
  ["Banyak Login", "Pengguna harus berpindah akun dan platform untuk menyelesaikan satu rangkaian pekerjaan."],
  ["Proses Terputus", "Akademik, pembelajaran, assessment, administrasi, dan layanan berjalan sebagai alur terpisah."],
  ["Sulit Melihat Gambaran Utuh", "Data tersedia, tetapi tersebar dan sulit diolah menjadi informasi institusi."],
] as const;

const principles = [
  { title: "Single Source of Truth", copy: "Data master dirancang digunakan bersama lintas modul tanpa membuat sumber yang saling bertentangan.", icon: Network },
  { title: "Single Sign-On", copy: "Arah pengembangan akses terpadu agar pengguna tidak perlu mengelola banyak akun untuk layanan kampus.", icon: LockKeyhole },
  { title: "Role-Based Access", copy: "Hak akses dirancang mengikuti peran dan tanggung jawab pengguna di institusi.", icon: UserRoundCheck },
  { title: "Tenant Isolation", copy: "Arsitektur dirancang untuk mengisolasi data setiap institusi dalam lingkungan layanannya.", icon: ShieldCheck },
  { title: "Auditability", copy: "Aktivitas penting dirancang dapat ditelusuri untuk mendukung kontrol dan akuntabilitas proses.", icon: ClipboardCheck },
] as const;

const personas = [
  ["Mahasiswa", "Akses akademik, pembelajaran, assessment, dan pengajuan layanan melalui pengalaman yang lebih terpadu."],
  ["Dosen", "Kelola kelas, materi, penilaian, dan aktivitas akademik tanpa perpindahan data yang berulang."],
  ["Admin & Operator", "Workflow operasional yang lebih terstruktur dengan data master yang konsisten."],
  ["Pimpinan", "Akses informasi lintas proses untuk membantu pemantauan dan pengambilan keputusan."],
] as const;

const academicJourney = ["PMB", "Student Master", "KRS", "Kelas Perkuliahan", "LMS", "Assessment", "Nilai", "KHS & Transkrip"];
const serviceJourney = ["Student Platform", "Pengajuan Layanan", "Campus Office", "Verifikasi & Approval", "Dokumen Resmi"];

export default function CampusCorePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-950">
      <ProductPageHeader current="campus-core" />

      <main>
        <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[linear-gradient(135deg,#f8fdff_0%,#ffffff_48%,#f6f5ff_100%)]">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_25%,rgba(6,182,212,0.13),transparent_30%)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-cyan-800 shadow-sm">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                4 MODUL SIAP IMPLEMENTASI
              </span>
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Campus Core</p>
              <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.08] text-slate-950 sm:text-5xl lg:text-6xl">
                Satu Fondasi Data untuk Perjalanan Kampus yang Lebih Terhubung
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Campus Core adalah integrated university platform untuk pengelolaan penjaminan mutu, akademik,
                administrasi, dan asesmen perguruan tinggi. Mulai dari empat modul inti dan kembangkan secara bertahap sesuai kebutuhan institusi.
              </p>
              <p className="mt-4 max-w-2xl rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
                {campusCoreScenarioNotice}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/#demo"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-semibold text-white shadow-lg shadow-slate-300 transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
                >
                  Jadwalkan Demo Campus Core
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#modul-campus"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 hover:border-cyan-300 hover:bg-cyan-50"
                >
                  Jelajahi Modul
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-8 -z-10 rounded-full bg-cyan-200/30 blur-3xl" />
              <div className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-2xl shadow-slate-200/70 backdrop-blur-xl sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-cyan-700">4 Modul Inti</p>
                    <p className="mt-1 text-sm font-semibold text-slate-950">Campus Core</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">Siap (skenario)</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {readyModules.map(({ key, label, name, icon: Icon }) => (
                    <div key={key} className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
                      <Icon className="h-6 w-6 text-cyan-700" aria-hidden="true" />
                      <p className="mt-3 text-sm font-semibold leading-5 text-slate-950">{label}</p>
                      <p className="mt-1 text-xs text-slate-500">{name}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-center">
                  <p className="text-xs font-medium text-cyan-800">Shared Data Foundation</p>
                  <p className="mt-1 text-sm font-semibold text-slate-950">Satu sumber data • Integrasi lintas modul</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Value Proposition"
            title="Menghubungkan Data, Workflow, dan Pengalaman Pengguna"
            description="Campus Core dikembangkan sebagai fondasi bersama agar perpindahan proses tidak selalu berarti membuat ulang data, akun, atau konteks kerja."
          />
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">
            {[
              [LayoutDashboard, "Satu Ekosistem", "Modul akademik dan operasional dirancang berbagi konteks melalui domain data yang jelas."],
              [Network, "Workflow Terhubung", "Alur antarmodul dirancang mengikuti perjalanan nyata pengguna di perguruan tinggi."],
              [ChartNoAxesCombined, "Informasi yang Lebih Utuh", "Data lintas proses diarahkan menjadi informasi yang relevan bagi operator dan pimpinan."],
            ].map(([Icon, title, copy]) => {
              const Component = Icon as typeof LayoutDashboard;
              return (
                <article key={String(title)} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <Component className="h-7 w-7 text-cyan-700" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold text-slate-950">{String(title)}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{String(copy)}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Tantangan Institusi"
            title="Kampus Tidak Membutuhkan Lebih Banyak Aplikasi yang Terpisah"
            description="Fragmentasi sistem menambah pekerjaan, memecah pengalaman pengguna, dan menyulitkan institusi memperoleh satu gambaran utuh."
          />
          <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map(([title, copy], index) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="text-xs font-semibold text-cyan-700">0{index + 1}</span>
                <h3 className="mt-4 font-semibold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="modul-campus" className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Modul Campus Core"
            title="Mulai dari Empat Modul Inti"
            description="Dalam skenario preview ini, empat modul menjadi pilihan awal implementasi. Modul lain tetap berada dalam roadmap pengembangan."
          />
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {readyModules.map(({ key, name, label, detail, icon: Icon }) => (
              <article key={key} className="flex flex-col rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">Siap (skenario)</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-950">{label}</h3>
                <p className="mt-1 text-xs font-semibold text-cyan-700">{name}</p>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{detail}</p>
                <Link href="/#demo" className="mt-5 inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-cyan-700 hover:text-cyan-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500">
                  Jadwalkan Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-14 max-w-6xl">
            <h3 className="text-xl font-semibold text-slate-950">Roadmap pengembangan berikutnya</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {roadmapModules.map(({ key, label, name, detail, icon: Icon }) => (
                <article key={key} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <Icon className="h-5 w-5 text-slate-500" aria-hidden="true" />
                  <h4 className="mt-4 font-semibold text-slate-950">{label}</h4>
                  {name !== label && <p className="mt-1 text-xs font-medium text-slate-500">{name}</p>}
                  <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
                  <p className="mt-4 text-xs font-semibold text-amber-700">Roadmap</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-[linear-gradient(180deg,#f7fdff_0%,#ffffff_100%)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <ProductSectionHeading
              eyebrow="Integrated Academic Journey"
              title="Dari Penerimaan hingga Transkrip"
              description="Rangkaian berikut menggambarkan visi integrasi data akademik, termasuk modul yang berada dalam roadmap."
              align="left"
            />
            <JourneyFlow items={academicJourney} ariaLabel="Alur perjalanan akademik Campus Core" />

            <div className="mt-16">
              <ProductSectionHeading
                eyebrow="Student Service Journey"
                title="Dari Pengajuan hingga Dokumen Resmi"
                description="Layanan mahasiswa dirancang bergerak melalui workflow yang dapat diverifikasi tanpa kehilangan konteks data pengguna."
                align="left"
              />
              <JourneyFlow items={serviceJourney} ariaLabel="Alur layanan mahasiswa Campus Core" />
            </div>

            <p className="mt-10 rounded-2xl border border-cyan-200 bg-white p-5 text-center text-base font-semibold text-slate-900 shadow-sm">
              Data tidak seharusnya dibuat ulang hanya karena proses berpindah modul.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Platform Principles"
            title="Dirancang untuk Sistem Institusi"
            description="Prinsip berikut menjadi arah arsitektur dan pengembangan Campus Core."
          />
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {principles.map(({ title, copy, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <Icon className="h-6 w-6 text-cyan-700" aria-hidden="true" />
                <h3 className="mt-4 text-sm font-semibold text-slate-950">{title}</h3>
                <p className="mt-3 text-xs leading-6 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Pengguna Campus Core"
            title="Satu Ekosistem, Beragam Tanggung Jawab"
            description="Pengalaman dan akses dirancang mengikuti kebutuhan setiap peran di perguruan tinggi."
          />
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {personas.map(([title, copy]) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <Building2 className="h-6 w-6 text-cyan-700" aria-hidden="true" />
                <h3 className="mt-4 font-semibold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white shadow-2xl shadow-slate-300 sm:px-10 lg:px-14">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Mulai implementasi Campus Core</p>
                <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
                  Pilih Modul yang Tepat untuk Kampus Anda
                </h2>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300">
                  Diskusikan kebutuhan institusi, lihat demonstrasi modul yang relevan, dan rencanakan tahapan implementasi bersama tim DigitalTech.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/#demo" className="inline-flex h-12 items-center justify-center rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-slate-950 hover:bg-cyan-300">
                  Jadwalkan Demo
                </Link>
                <Link href="/suara-kampus#survey" className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10">
                  Daftar minat modul berikutnya
                </Link>
                <Link href="/suara-kampus" className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10">
                  Suara Kampus 2026
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ProductPageFooter />
    </div>
  );
}
