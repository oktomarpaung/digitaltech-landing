import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  ClipboardCheck,
  MonitorCheck,
  ScanLine,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import {
  ProductPageFooter,
  ProductPageHeader,
  ProductSectionHeading,
} from "@/components/products/product-page-shell";

export const metadata: Metadata = {
  title: "Assess Suite | Digital Assessment Platform | DigitalTech",
  description:
    "DigitalTech Assess Suite menyediakan CBT Assess, OSCE Assess, dan Tutor Assess untuk kebutuhan asesmen digital institusi pendidikan dan kesehatan.",
  alternates: { canonical: "https://digitaltechsolusi.com/assess-suite" },
  openGraph: {
    title: "Assess Suite | Digital Assessment Platform",
    description: "CBT Assess, OSCE Assess, dan Tutor Assess tersedia untuk mendukung asesmen digital institusi.",
    url: "https://digitaltechsolusi.com/assess-suite",
    siteName: "DigitalTech Solusi Nusantara",
    type: "website",
    images: [{ url: "/og-digitaltech.png", width: 1200, height: 630, alt: "DigitalTech Assess Suite" }],
  },
};

const demos = {
  cbt: "https://cbt.digitaltechsolusi.com",
  osce: "https://osce.digitaltechsolusi.com",
  tutor: "https://tutor.digitaltechsolusi.com",
} as const;

const products = [
  {
    name: "CBT Assess",
    label: "Computer Based Test",
    copy: "Platform ujian online dengan bank soal, AI Word Import, kartu login peserta, monitoring real-time, analisis butir, dan export hasil.",
    image: "/screenshots/cbt/cbt-ujian-peserta.png",
    alt: "Tampilan ujian peserta CBT Assess",
    demo: demos.cbt,
    icon: MonitorCheck,
    features: ["Bank soal terstruktur", "Ujian berbasis sesi", "Monitoring peserta", "Analisis butir"],
  },
  {
    name: "OSCE Assess",
    label: "OSCE Digital",
    copy: "Platform digital untuk pengaturan sesi, station, penguji, rubrik, penilaian per station, akses PIN atau QR, dan rekap nilai.",
    image: "/screenshots/osce/osce-form-penguji.png",
    alt: "Form penilaian penguji OSCE Assess",
    demo: demos.osce,
    icon: Stethoscope,
    features: ["Manajemen station", "Rubrik digital", "Examiner scoring", "Rekap nilai OSCE"],
  },
  {
    name: "Tutor Assess",
    label: "Tutorial dan PBL",
    copy: "Sistem penilaian tutorial/PBL untuk absensi, rubrik, draft, submit final, dokumentasi tutor, dan rekap nilai mahasiswa.",
    image: "/screenshots/tutor/tutor-form-penilaian-2.png",
    alt: "Form penilaian tutorial Tutor Assess",
    demo: demos.tutor,
    icon: UsersRound,
    features: ["Tutorial I dan II", "Rubrik aktif", "Draft dan submit final", "Rekap nilai tutorial"],
  },
] as const;

const screenshots = [
  { src: "/screenshots/cbt/cbt-word-ai-preview.png", alt: "CBT Assess Impor Soal Word Berbasis AI", title: "AI Word Question Import", product: "CBT Assess" },
  { src: "/screenshots/cbt/cbt-analisis-butir.png", alt: "Analisis butir CBT Assess", title: "Analisis Butir", product: "CBT Assess" },
  { src: "/screenshots/osce/osce-dashboard.png", alt: "Dashboard OSCE Assess", title: "Dashboard Kegiatan OSCE", product: "OSCE Assess" },
  { src: "/screenshots/osce/osce-station.png", alt: "Manajemen station OSCE Assess", title: "Manajemen Station", product: "OSCE Assess" },
  { src: "/screenshots/tutor/tutor-dashboard.png", alt: "Dashboard Tutor Assess", title: "Dashboard Tutorial", product: "Tutor Assess" },
  { src: "/screenshots/tutor/tutor-rubrik.png", alt: "Rubrik Tutor Assess", title: "Rubrik Penilaian", product: "Tutor Assess" },
] as const;

const useCases = [
  { title: "Ujian Akademik", copy: "PMB, ujian blok, ujian semester, ujian teori, dan try out internal.", icon: ClipboardCheck },
  { title: "Ujian Keterampilan Klinis", copy: "OSCE semester, ujian keterampilan blok, simulasi UKMPPD internal, dan praktik klinik.", icon: ScanLine },
  { title: "Tutorial dan PBL", copy: "Penilaian tutorial, aktivitas diskusi, sikap profesional, learning issue, dan rekap blok.", icon: UsersRound },
] as const;

export default function AssessSuitePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-950">
      <ProductPageHeader current="assess-suite" />

      <main>
        <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[linear-gradient(135deg,#f7fdff_0%,#ffffff_50%,#f7f5ff_100%)]">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(6,182,212,0.14),transparent_30%)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-800">
                <Check className="h-4 w-4" aria-hidden="true" />
                SIAP IMPLEMENTASI
              </span>
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">DigitalTech Assess Suite</p>
              <h1 className="mt-3 text-4xl font-semibold leading-[1.08] text-slate-950 sm:text-5xl lg:text-6xl">
                Asesmen Digital yang Terstruktur, Terukur, dan Terdokumentasi
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Satu rangkaian produk untuk menyelenggarakan CBT, OSCE, dan penilaian tutorial/PBL
                dengan workflow yang dirancang untuk institusi pendidikan dan kesehatan.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#produk" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-semibold text-white shadow-lg shadow-slate-300 hover:bg-slate-800">
                  Jelajahi Produk
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="#demo-produk" className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 hover:border-cyan-300 hover:bg-cyan-50">
                  Lihat Demo
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-2xl">
              <div className="absolute -inset-8 -z-10 rounded-full bg-cyan-200/30 blur-3xl" />
              <div className="overflow-hidden rounded-3xl border border-white/80 bg-white p-3 shadow-2xl shadow-slate-200/80">
                <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                  </div>
                  <span className="text-[11px] font-semibold text-cyan-700">CBT ASSESS</span>
                </div>
                <div className="relative mt-3 aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
                  <Image
                    src="/screenshots/cbt/cbt-word-ai-preview.png"
                    alt="Preview Impor Soal Word Berbasis AI pada CBT Assess"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2 px-1 pb-1 pt-3">
                  {["AI-assisted Import", "Real-time Monitoring", "Analytics Ready"].map((item) => (
                    <span key={item} className="rounded-lg bg-slate-50 px-2 py-2 text-center text-[10px] font-semibold text-slate-600">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="produk" className="scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Tiga Produk Asesmen"
            title="Assess Suite untuk Beragam Workflow Akademik"
            description="Setiap produk memiliki workflow khusus, tetapi tetap membawa prinsip yang sama: mudah dipantau, terdokumentasi, dan siap digunakan oleh institusi."
          />
          <div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-3">
            {products.map(({ name, label, copy, image, alt, demo, icon: Icon, features }) => (
              <article key={name} className="flex overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60">
                <div className="flex w-full flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-200 bg-slate-100">
                    <Image src={image} alt={alt} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover object-top" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-cyan-700">{label}</p>
                        <h2 className="text-xl font-semibold text-slate-950">{name}</h2>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-7 text-slate-600">{copy}</p>
                    <ul className="mt-5 grid gap-2 text-sm text-slate-700">
                      {features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <Check className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex h-11 items-center justify-center rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-slate-800"
                    >
                      Lihat Demo {name}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-[linear-gradient(135deg,#f0fbff_0%,#ffffff_55%,#f5f3ff_100%)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-3 py-1.5 text-xs font-semibold text-violet-700 shadow-sm">
                <BrainCircuit className="h-4 w-4" aria-hidden="true" />
                AI WORD QUESTION IMPORT
              </span>
              <h2 className="mt-5 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
                Impor Soal Word Berbasis AI
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Upload file Word dosen, lalu CBT Assess membantu membaca struktur soal, mendeteksi opsi,
                kunci jawaban, media, tabel, dan rumus sebelum menampilkan preview koreksi.
              </p>
              <ul className="mt-6 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                {["Deteksi soal dan opsi", "Deteksi kunci jawaban", "Confidence score", "Preview sebelum simpan", "Media, tabel, dan rumus", "Migrasi soal lama"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href={demos.cbt} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-semibold text-white hover:bg-slate-800">
                Lihat Demo CBT Assess
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="overflow-hidden rounded-3xl border border-white bg-white p-3 shadow-2xl shadow-cyan-100">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
                <Image
                  src="/screenshots/cbt/cbt-word-ai-preview.png"
                  alt="CBT Assess membaca dan memvalidasi soal Word berbasis AI"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Product Screenshots"
            title="Tampilan Nyata Produk Assess Suite"
            description="Cuplikan aplikasi CBT Assess, OSCE Assess, dan Tutor Assess yang tersedia untuk didemonstrasikan kepada institusi."
          />
          <div className="mx-auto mt-10 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {screenshots.map(({ src, alt, title, product }) => (
              <figure key={src} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover object-top transition-transform duration-300 hover:scale-[1.02]" />
                </div>
                <figcaption className="flex items-center justify-between gap-4 p-4">
                  <span className="text-sm font-semibold text-slate-900">{title}</span>
                  <span className="whitespace-nowrap text-[11px] font-semibold text-cyan-700">{product}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Use Cases"
            title="Dibangun untuk Workflow Penilaian Institusi"
            description="Assess Suite mendukung tiga konteks penilaian yang membutuhkan proses, peran, dan dokumentasi berbeda."
          />
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">
            {useCases.map(({ title, copy, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <Icon className="h-7 w-7 text-cyan-700" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="demo-produk" className="scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Demo Produk"
            title="Lihat Workflow Assess Suite secara Langsung"
            description="Buka demo produk yang relevan atau jadwalkan sesi bersama tim kami untuk membahas kebutuhan institusi Anda."
          />
          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
            {products.map(({ name, demo, icon: Icon }) => (
              <a
                key={name}
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-lg"
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-cyan-700" aria-hidden="true" />
                  <span className="text-sm font-semibold text-slate-900">Demo {name}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
          <div className="mx-auto max-w-6xl rounded-3xl bg-slate-950 px-6 py-12 text-white shadow-2xl shadow-slate-300 sm:px-10 lg:px-14">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Assess Suite — Siap Implementasi</p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">Siapkan Asesmen Digital Institusi Anda</h2>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300">
                  Diskusikan kombinasi CBT Assess, OSCE Assess, dan Tutor Assess serta skema implementasi yang sesuai.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/#demo" className="inline-flex h-12 items-center justify-center rounded-xl bg-cyan-400 px-6 text-sm font-semibold text-slate-950 hover:bg-cyan-300">
                  Minta Proposal
                </Link>
                <Link href="/#demo" className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 px-6 text-sm font-semibold text-white hover:bg-white/10">
                  Jadwalkan Demo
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
