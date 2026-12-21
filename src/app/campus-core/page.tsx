import type { Metadata } from "next";
import Link from "next/link";
import { CampusCoreShowcase } from "@/components/products/campus-core-showcase";
import { campusCoreScenarioModules } from "@/lib/campus-core-marketing-preview";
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
    "Campus Core — platform pengelolaan perguruan tinggi untuk E-Office, SPMI, SIAKAD, dan Assessment.",
  alternates: { canonical: "https://digitaltechsolusi.com/campus-core" },
  openGraph: {
    title: "Campus Core | Integrated University Platform",
    description:
      "Platform pengelolaan perguruan tinggi untuk administrasi digital, penjaminan mutu, akademik, dan asesmen.",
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
  { title: "Single Source of Truth", copy: "Prinsip data master yang konsisten untuk kebutuhan lintas modul.", icon: Network },
  { title: "Data Governance", copy: "Tata kelola data dan akses sebagai fondasi operasional institusi.", icon: LockKeyhole },
  { title: "Role-Based Access", copy: "Pengelolaan hak akses mengikuti peran dan tanggung jawab pengguna di institusi.", icon: UserRoundCheck },
  { title: "Tenant Isolation", copy: "Pemisahan lingkungan data antar institusi sebagai prinsip tata kelola platform.", icon: ShieldCheck },
  { title: "Auditability", copy: "Penelusuran aktivitas sebagai dasar kontrol dan akuntabilitas proses.", icon: ClipboardCheck },
] as const;

const personas = [
  ["Mahasiswa", "Layanan akademik, asesmen, dan riwayat studi dalam konteks data institusi."],
  ["Dosen", "Kelola kelas, penilaian, dan aktivitas akademik sesuai tanggung jawab."],
  ["Admin & Operator", "Workflow operasional yang lebih terstruktur dengan data master yang konsisten."],
  ["Pimpinan", "Akses informasi lintas proses untuk membantu pemantauan dan pengambilan keputusan."],
] as const;

const academicJourney = ["Data Akademik", "KRS", "Kelas Perkuliahan", "Assessment", "Nilai", "KHS & Transkrip"];
const serviceJourney = ["Pengajuan & Surat", "E-Office", "Disposisi", "Verifikasi & Approval", "Arsip Digital"];

export default function CampusCorePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-950">
      <ProductPageHeader current="campus-core" />

      <main>
        <section className="relative isolate overflow-hidden bg-[#060d19] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{backgroundImage:"radial-gradient(ellipse at 78% 28%,rgba(8,145,178,.23),transparent 50%),radial-gradient(ellipse at 95% 90%,rgba(99,102,241,.2),transparent 48%),radial-gradient(ellipse at 0% 10%,rgba(30,64,175,.14),transparent 40%),linear-gradient(rgba(117,180,211,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(117,180,211,.045) 1px,transparent 1px)",backgroundSize:"auto,auto,auto,56px 56px,56px 56px"}} />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-14 sm:px-6 sm:py-20 lg:grid-cols-[0.90fr_1.10fr] lg:gap-12 lg:px-8 lg:py-24">
            <div className="min-w-0">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-300">Campus Core</p>
              <p className="mt-2 text-sm font-medium text-slate-300">Integrated University Platform</p>
              <h1 className="mt-3 max-w-2xl text-4xl font-black leading-[1.07] tracking-[-0.045em] text-white sm:text-5xl lg:text-[clamp(2.75rem,4.4vw,4.5rem)]">
                Kampus digital.
                <span className="block bg-gradient-to-r from-cyan-200 via-cyan-400 to-blue-300 bg-clip-text text-transparent">Terhubung dalam satu sistem.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Satu platform untuk administrasi digital, penjaminan mutu, akademik, dan asesmen. Bangun ekosistem kampus yang lebih efisien dengan data dan workflow yang terstruktur.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-slate-200">
                {readyModules.map(({ key, label, icon: Icon }) => (
                  <Link key={key} href={"#modul-" + key} className="flex min-h-10 min-w-0 items-center gap-2 rounded-lg border border-slate-700/70 bg-white/[0.035] px-3 py-2 transition hover:border-cyan-400/70 hover:bg-cyan-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
                    <Icon className="h-4 w-4 flex-none text-cyan-300" aria-hidden="true" />
                    <span className="text-xs font-semibold leading-5 sm:text-sm">{label}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/#demo" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 text-sm font-bold text-[#061523] shadow-[0_0_35px_rgba(34,211,238,.22)] transition hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081322]">
                  Jadwalkan Demo Campus Core <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="#modul-campus" className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-600 bg-white/[0.04] px-5 text-sm font-bold text-white transition hover:border-cyan-400 hover:bg-cyan-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
                  Jelajahi Modul
                </Link>
              </div>
            </div>
            <CampusCoreShowcase />
          </div>
        </section>

        <section id="modul-campus" className="scroll-mt-32 border-y border-slate-800 bg-[#0a1627] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Modul Campus Core</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">Empat modul. Satu fondasi.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">Pilih modul yang tepat untuk kebutuhan administrasi, mutu, akademik, dan asesmen institusi Anda.</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {readyModules.map(({ key, name, label, detail, icon: Icon }) => (
              <article key={key} id={"modul-" + key} className={"group flex min-w-0 scroll-mt-32 flex-col rounded-2xl border p-5 shadow-lg transition duration-200 hover:-translate-y-1 hover:border-cyan-300/60 " + (key === "office" ? "border-cyan-400/60 bg-gradient-to-br from-[#13334a] via-[#10243a] to-[#101d2e] shadow-cyan-950/40" : "border-slate-700/80 bg-[#101e31] shadow-black/10")}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">{label}</h3>
                <p className="mt-1 text-xs font-semibold text-cyan-200">{name}</p>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-300">{detail}</p>
                <Link href="/#demo" className="mt-5 inline-flex items-center gap-2 border-t border-slate-700 pt-4 text-sm font-semibold text-cyan-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
                  Jadwalkan Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Value Proposition"
            title="Menghubungkan Data, Workflow, dan Pengalaman Pengguna"
            description="Campus Core menempatkan data, proses kerja, dan pengalaman pengguna dalam satu kerangka tata kelola institusi."
          />
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">
            {[
              [LayoutDashboard, "Satu Ekosistem", "Konteks data akademik dan operasional yang konsisten untuk mendukung proses lintas modul."],
              [Network, "Workflow Terhubung", "Alur kerja yang mengikuti kebutuhan operasional pengguna perguruan tinggi."],
              [ChartNoAxesCombined, "Informasi yang Lebih Utuh", "Informasi lintas proses untuk mendukung pemantauan operator dan pengambilan keputusan pimpinan."],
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

        <section className="border-y border-slate-200 bg-[linear-gradient(180deg,#f7fdff_0%,#ffffff_100%)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <ProductSectionHeading
              eyebrow="Integrated Academic Journey"
              title="Dari Pengelolaan Akademik hingga Transkrip"
              description="Alur pengelolaan akademik dari data master, rencana studi, kelas, asesmen, hingga hasil studi."
              align="left"
            />
            <JourneyFlow items={academicJourney} ariaLabel="Alur perjalanan akademik Campus Core" />

            <div className="mt-16">
              <ProductSectionHeading
                eyebrow="Document Workflow"
                title="Dari Pengajuan hingga Arsip Digital"
                description="Alur administrasi E-Office untuk persuratan, disposisi, persetujuan, dan pengarsipan dokumen."
                align="left"
              />
              <JourneyFlow items={serviceJourney} ariaLabel="Alur layanan mahasiswa Campus Core" />
            </div>

            <p className="mt-10 rounded-2xl border border-cyan-200 bg-white p-5 text-center text-base font-semibold text-slate-900 shadow-sm">
              Data konsisten, alur kerja terhubung.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ProductSectionHeading
            eyebrow="Platform Principles"
            title="Tata Kelola Platform Institusi"
            description="Prinsip tata kelola data, akses, dan proses operasional Campus Core."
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
            description="Solusi untuk kebutuhan akademik dan operasional berbagai peran di perguruan tinggi."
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

        <section id="perluasan-modul" className="border-t border-slate-200 bg-white px-4 py-10 sm:px-6 lg:px-8">
          <details className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-slate-900 marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500">
              Roadmap & perluasan ekosistem Campus Core <span aria-hidden="true" className="text-xl text-cyan-700">+</span>
            </summary>
            <p className="mt-4 text-sm leading-6 text-slate-600">Rencana perluasan di luar empat modul inti: pembelajaran, keuangan, penerimaan mahasiswa, layanan mahasiswa dan dosen, serta akses terpadu (SSO). Cakupan dan ketersediaan mengikuti roadmap, bukan paket modul inti.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {roadmapModules.map(({ key, label, name, detail, icon: Icon }) => (
                <article key={key} className="rounded-xl border border-slate-200 bg-white p-4">
                  <Icon className="h-5 w-5 text-cyan-700" aria-hidden="true" />
                  <h3 className="mt-3 font-semibold text-slate-900">{label}</h3>
                  {name !== label && <p className="mt-1 text-xs text-slate-500">{name}</p>}
                  <p className="mt-2 text-xs leading-5 text-slate-600">{detail}</p>
                </article>
              ))}
            </div>
          </details>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white shadow-2xl shadow-slate-300 sm:px-10 lg:px-14">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Solusi Campus Core untuk Institusi</p>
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
              </div>
            </div>
          </div>
        </section>
      </main>

      <ProductPageFooter />
    </div>
  );
}
