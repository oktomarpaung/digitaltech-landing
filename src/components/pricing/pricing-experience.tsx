"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  ClipboardCheck,
  CloudCog,
  GraduationCap,
  Layers3,
  LockKeyhole,
  MonitorSmartphone,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  assessTiers,
  assessPromoPrice,
  ASSESS_PROMO_PERCENT,
  billedPrice,
  campusAddOns,
  campusTiers,
  formatRupiah,
  priceLabel,
  quoteUrl,
} from "@/lib/pricing-preview";
import type { Billing, CampusAddOn } from "@/lib/pricing-preview";

type Product = "campus" | "assess";

type Plan = {
  name: string;
  subtitle: string;
  icon: LucideIcon;
  features: readonly string[];
  monthly: number | null;
  regularMonthly?: number | null;
  highlight?: boolean;
  savings?: number;
};

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#091424]";

function PlanCard({ plan, scale, billing }: { plan: Plan; scale: string; billing: Billing }) {
  const Icon = plan.icon;
  const highlighted = Boolean(plan.highlight);
  const promo = plan.regularMonthly != null && plan.monthly != null;
  return (
    <article className={"relative flex h-full min-w-0 flex-col rounded-[1.45rem] border p-5 transition duration-300 hover:-translate-y-1 sm:p-6 " + (highlighted ? "border-cyan-400/80 bg-gradient-to-b from-[#123049] via-[#112137] to-[#0b1728] shadow-[0_0_48px_rgba(34,211,238,0.13)]" : "border-slate-700/80 bg-[#0e1a2c] hover:border-cyan-500/60")}>
      <div className="flex min-h-11 items-center justify-between gap-2">
        <span className={"flex h-11 w-11 flex-none items-center justify-center rounded-xl border " + (highlighted ? "border-cyan-300/30 bg-cyan-300/15 text-cyan-200" : "border-slate-600 bg-slate-800/80 text-cyan-300")}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {highlighted && <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-cyan-100">Rekomendasi</span>}
          {promo && <span className="rounded-full bg-gradient-to-r from-amber-300 to-orange-300 px-3 py-1.5 text-[11px] font-black tracking-wide text-[#291706] shadow-[0_0_18px_rgba(251,191,36,.22)]">−{ASSESS_PROMO_PERCENT}%</span>}
        </div>
      </div>
      <h2 className={"mt-5 text-xl font-bold leading-tight text-white " + (promo ? "sm:min-h-[3.25rem]" : "")}>{plan.name}</h2>
      <p className="mt-2 min-h-12 text-sm leading-6 text-slate-300">{plan.subtitle}</p>
      <div className="mt-5 border-b border-slate-700/70 pb-5">
        {plan.monthly === null ? (
          <p className="text-2xl font-bold tracking-tight text-white">Harga khusus</p>
        ) : (
          <>
            {promo && <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1"><span className="text-xs font-semibold text-slate-400">Harga normal</span><s className="text-sm font-semibold tabular-nums text-slate-400 decoration-amber-300/80">{priceLabel(plan.regularMonthly ?? null, billing)}</s></div>}
            <p className={"text-[clamp(1.35rem,2.25vw,2.05rem)] font-extrabold leading-tight tracking-[-0.045em] tabular-nums " + (promo ? "text-amber-200" : highlighted ? "text-cyan-200" : "text-white")}>{priceLabel(plan.monthly, billing)}</p>
            <p className="mt-1 text-sm text-slate-300">/ {billing === "annual" ? "tahun" : "bulan"}</p>
            {promo && <p className="mt-2 text-xs font-semibold text-amber-200">Hemat {formatRupiah(billedPrice((plan.regularMonthly ?? 0) - (plan.monthly ?? 0), billing))} / {billing === "annual" ? "tahun" : "bulan"}</p>}
            {billing === "annual" && (
              <p className="mt-2 text-xs leading-5 text-emerald-300">Hemat {formatRupiah(plan.monthly)} / tahun · efektif {formatRupiah(billedPrice(plan.monthly, "annual") / 12)} / bulan</p>
            )}
            {Boolean(plan.savings && billing === "monthly") && (
              <p className="mt-2 text-xs font-medium text-emerald-300">Hemat {formatRupiah(plan.savings ?? 0)} / bulan dibanding pembelian satuan</p>
            )}
          </>
        )}
      </div>
      <ul className="mt-5 flex-1 space-y-3">
        {plan.features.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-5 text-slate-200">
            <Check className="mt-px h-4 w-4 flex-none text-cyan-300" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <a
        className={"mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-3 text-center text-sm font-bold transition " + (promo ? "bg-gradient-to-r from-amber-300 to-orange-300 text-[#291706] shadow-lg shadow-amber-950/30 hover:from-amber-200 hover:to-orange-200" : highlighted ? "bg-cyan-300 text-[#071421] shadow-lg shadow-cyan-950/40 hover:bg-cyan-200" : "border border-slate-600 text-slate-100 hover:border-cyan-400 hover:bg-cyan-950/50") + " " + focus}
        href={quoteUrl(plan.name, scale, billing, plan.monthly, plan.regularMonthly)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {promo ? "Dapatkan Promo" : "Minta Penawaran"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </article>
  );
}

function PriceTable({ product }: { product: Product }) {
  const heading = "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-300";
  const cell = "whitespace-nowrap border-t border-slate-700/60 px-4 py-3 text-sm tabular-nums text-slate-200";
  const format = (n: number | null) => n === null ? "Custom" : formatRupiah(n);
  const promoCell = (n: number | null) => n === null ? "Custom" : <><s className="block text-xs text-slate-400">{format(n)}</s><span className="mt-1 block font-bold text-amber-200">{format(assessPromoPrice(n))}</span></>;
  return (
    <details className="mt-6 rounded-2xl border border-slate-700/80 bg-[#0d192a]">
      <summary className={"cursor-pointer list-none px-5 py-4 text-sm font-semibold text-cyan-200 marker:content-none " + focus}>
        <span className="flex items-center justify-between gap-3">Lihat tarif lengkap semua skala institusi <span aria-hidden="true" className="text-xl font-normal">+</span></span>
      </summary>
      <div className="border-t border-slate-700/80 p-4">
        <p className="mb-3 text-xs text-slate-400">{product === "campus" ? "Tarif langganan per bulan. Kolom implementasi adalah jasa awal terpisah, bukan biaya lisensi. Gunakan kalkulator untuk melihat pembayaran tahunan." : "Harga normal dicoret; tarif promo 50% per bulan untuk paket berharga tetap. Ketentuan akhir mengikuti penawaran resmi."}</p>
        <div className="overflow-x-auto rounded-lg border border-slate-700/70">
          {product === "campus" ? (
            <table className="w-full min-w-[810px] border-collapse">
              <thead className="bg-slate-800/75">
                <tr>
                  {["Mahasiswa aktif", "SIAKAD", "SPMI", "E-Office", "Assessment", "Integrated", "Implementasi awal"].map((name) => <th className={heading} scope="col" key={name}>{name}</th>)}
                </tr>
              </thead>
              <tbody>
                {campusTiers.map((tier) => (
                  <tr key={tier.label} className="hover:bg-slate-800/35">
                    <th scope="row" className={cell + " text-left font-medium"}>{tier.label}</th>
                    <td className={cell}>{format(tier.core)}</td><td className={cell}>{format(tier.quality)}</td><td className={cell}>{format(tier.office)}</td><td className={cell}>{format(tier.assessment)}</td>
                    <td className={cell + " font-semibold text-cyan-200"}>{format(tier.integrated)}</td><td className={cell}>{format(tier.setup)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full min-w-[590px] border-collapse">
              <thead className="bg-slate-800/75"><tr>{["Peserta aktif", "CBT", "OSCE", "Tutor", "Medical Assessment Suite"].map((name) => <th scope="col" className={heading} key={name}>{name}</th>)}</tr></thead>
              <tbody>
                {assessTiers.map((tier) => <tr key={tier.label} className="hover:bg-slate-800/35">
                  <th scope="row" className={cell + " text-left font-medium"}>{tier.label}</th><td className={cell}>{promoCell(tier.cbt)}</td><td className={cell}>{promoCell(tier.osce)}</td><td className={cell}>{promoCell(tier.tutor)}</td><td className={cell}>{promoCell(tier.suite)}</td>
                </tr>)}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </details>
  );
}

const included = [
  { icon: CloudCog, title: "Cloud & pemeliharaan", detail: "Hosting standar, monitoring, maintenance, dan pembaruan versi sesuai paket serta batas penggunaan." },
  { icon: LockKeyhole, title: "Keamanan & data", detail: "Pengaturan akses, backup, retensi, dan ekspor data sesuai cakupan layanan yang disepakati." },
  { icon: UsersRound, title: "Dukungan institusi", detail: "Dukungan teknis standar; pelatihan awal dan pendampingan implementasi sesuai penawaran." },
  { icon: Layers3, title: "Skala bertahap", detail: "Tambah modul atau kapasitas sesuai kebutuhan dan ketersediaan produk yang terverifikasi." },
];

const faqs = [
  ["Bagaimana harga langganan dihitung?", "Harga Campus Core didasarkan pada jumlah mahasiswa aktif institusi. Assess Suite menggunakan jumlah peserta aktif terdaftar. Data alumni dan historis tidak otomatis menambah tier; definisi akhir mengikuti kontrak."],
  ["Bagaimana pembayaran tahunan?", "Pembayaran di muka untuk 12 bulan dikenakan tarif setara 11 bulan. Pada simulasi promo Assess Suite, kalkulator memakai tarif promo sebagai dasar tarif tahunan. Ketentuan promosi final mengikuti penawaran resmi."],
  ["Apa yang termasuk dalam biaya implementasi?", "Penyiapan tenant, konfigurasi struktur dan akses, migrasi data standar, pelatihan admin, simulasi, UAT, dan pendampingan go-live sesuai scope. Biaya jasa ini terpisah dari langganan."],
  ["Apakah dapat memilih modul tertentu?", "Ya, kalkulator Campus Core menyediakan fondasi Campus SIAKAD dan add-on. Kebutuhan modul mandiri atau integrasi dengan SIAKAD pihak lain ditinjau melalui konsultasi teknis."],
  ["Apakah OSCE dan Tutor termasuk Campus Assess?", "OSCE Assess dan Tutor Assess merupakan layanan khusus Assess Suite, tidak otomatis termasuk Campus Assess reguler. Cakupan irisan fungsi asesmen ditentukan dalam penawaran agar tidak terjadi penagihan ganda."],
  ["Bagaimana dengan pajak, AI, dan ujian serentak?", "Estimasi belum termasuk pajak. Kuota penyimpanan, AI, kapasitas ujian serentak, integrasi eksternal, SLA premium dan infrastruktur khusus ditetapkan setelah validasi kebutuhan."],
];

export function PricingExperience({ initialProduct = "campus" }: { initialProduct?: Product }) {
  const [product, setProduct] = useState<Product>(initialProduct);
  const [billing, setBilling] = useState<Billing>("monthly");
  const [campusIndex, setCampusIndex] = useState(0);
  const [assessIndex, setAssessIndex] = useState(0);
  const [addOns, setAddOns] = useState<CampusAddOn[]>(["quality", "office", "assessment"]);
  const campus = campusTiers[campusIndex];
  const assess = assessTiers[assessIndex];
  const scale = product === "campus" ? campus.label : assess.label;
  const sumCampus = campus.core === null ? null : campus.core + (campus.quality ?? 0) + (campus.office ?? 0) + (campus.assessment ?? 0);
  const sumAssess = assess.cbt === null ? null : (assessPromoPrice(assess.cbt) ?? 0) + (assessPromoPrice(assess.osce) ?? 0) + (assessPromoPrice(assess.tutor) ?? 0);
  const assessSuitePromo = assessPromoPrice(assess.suite);
  const modular = campus.core === null ? null : campus.core + addOns.reduce((sum, key) => sum + (campus[key] ?? 0), 0);

  const campusPlans: Plan[] = [
    { name: "Campus Essential", subtitle: "Fondasi akademik untuk memulai digitalisasi kampus.", icon: GraduationCap, monthly: campus.core, features: ["Campus SIAKAD", "Master data dan kurikulum", "KRS, kelas, nilai, KHS dan transkrip", "Tugas akhir / KTI / skripsi", "Administrasi akademik"] },
    { name: "Campus Integrated", subtitle: "Empat modul inti untuk akademik, mutu, administrasi, dan asesmen.", icon: Layers3, monthly: campus.integrated, highlight: true, savings: sumCampus !== null && campus.integrated !== null ? sumCampus - campus.integrated : 0, features: ["Campus SIAKAD", "Campus Quality / SPMI", "Campus Office / E-Office", "Campus Assess / Assessment", "Dukungan standar lintas modul"] },
    { name: "Campus Enterprise", subtitle: "Solusi bagi institusi besar dan kebutuhan infrastruktur khusus.", icon: Building2, monthly: null, features: ["Cakupan modul berdasarkan kebutuhan", "Skala institusi besar / beberapa kampus", "Integrasi dan migrasi khusus", "Infrastruktur dan SLA sesuai kontrak", "Penawaran yang disesuaikan"] },
  ];

  const assessPlans: Plan[] = [
    { name: "CBT Assess", subtitle: "Asesmen teori berbasis komputer.", icon: MonitorSmartphone, monthly: assessPromoPrice(assess.cbt), regularMonthly: assess.cbt, features: ["Bank soal dan blueprint", "Impor soal Word berbasis AI", "Ujian dan monitoring", "Analisis butir dan laporan"] },
    { name: "OSCE Assess", subtitle: "Asesmen keterampilan klinik.", icon: Stethoscope, monthly: assessPromoPrice(assess.osce), regularMonthly: assess.osce, features: ["Manajemen station dan sesi", "Rubrik penilaian digital", "Penugasan penguji", "Rekap penilaian OSCE"] },
    { name: "Tutor Assess", subtitle: "Evaluasi tutorial dan PBL.", icon: UsersRound, monthly: assessPromoPrice(assess.tutor), regularMonthly: assess.tutor, features: ["Rubrik penilaian terstruktur", "Kehadiran dan aktivitas tutorial", "Catatan dan evaluasi tutor", "Rekap penilaian kelompok"] },
    { name: "Medical Assessment Suite", subtitle: "Paket asesmen pendidikan kesehatan yang lengkap.", icon: ClipboardCheck, monthly: assessSuitePromo, regularMonthly: assess.suite, highlight: true, savings: sumAssess !== null && assessSuitePromo !== null ? sumAssess - assessSuitePromo : 0, features: ["CBT Assess", "OSCE Assess", "Tutor Assess", "Satu paket berlangganan"] },
  ];

  const plans = product === "campus" ? campusPlans : assessPlans;

  return (
    <main id="pricing" className="bg-[#07101e] text-white">
      <section className="relative isolate overflow-hidden border-b border-slate-800">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundImage: "radial-gradient(ellipse at 19% 0%, rgba(8,145,178,.25), transparent 48%), radial-gradient(ellipse at 92% 17%, rgba(30,64,175,.2), transparent 48%), linear-gradient(rgba(125,211,252,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,.035) 1px, transparent 1px)", backgroundSize: "auto, auto, 48px 48px, 48px 48px" }} />
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">
              <Sparkles className="h-4 w-4" aria-hidden="true" /> DigitalTech Subscription
            </div>
            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-black leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              Pilih paket yang tumbuh bersama <span className="bg-gradient-to-r from-cyan-200 via-cyan-400 to-blue-300 bg-clip-text text-transparent">kampus Anda.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Langganan fleksibel, harga berdasarkan skala institusi, dan pilihan modul sesuai kebutuhan. Tidak perlu membeli seluruh ekosistem sekaligus.
            </p>
            <p className="mx-auto mt-5 max-w-2xl rounded-xl border border-amber-300/25 bg-amber-300/5 px-4 py-2 text-xs leading-5 text-amber-200">
              Preview skenario komersial — empat modul Campus Core diasumsikan siap. Tarif merupakan estimasi rancangan, bukan penawaran resmi atau konfirmasi go-live.
            </p>
          </div>

          <div className="relative isolate mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-amber-300/40 bg-gradient-to-br from-[#32223a] via-[#18253b] to-[#0c3a49] p-5 shadow-[0_12px_50px_rgba(251,191,36,.09)] sm:p-7">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{backgroundImage:"radial-gradient(ellipse at 5% 10%,rgba(251,191,36,.22),transparent 55%),linear-gradient(120deg,transparent 48%,rgba(255,255,255,.04) 48%,rgba(255,255,255,.04) 50%,transparent 50%)",backgroundSize:"auto,46px 46px"}} />
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                <div className="shrink-0 text-center">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-100">Hemat</p>
                  <p className="bg-gradient-to-b from-amber-100 via-amber-300 to-orange-400 bg-clip-text text-5xl font-black leading-none tracking-[-0.08em] text-transparent sm:text-6xl">{ASSESS_PROMO_PERCENT}%</p>
                </div>
                <div className="border-l border-amber-200/25 pl-4 sm:pl-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-200">Promo Assess Suite</p>
                  <h2 className="mt-1 text-lg font-black leading-tight text-white sm:text-2xl">Asesmen digital, separuh harga.</h2>
                  <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-sm">CBT, OSCE, Tutor, dan Medical Assessment Suite. Berlaku pada tarif langganan berharga tetap.</p>
                </div>
              </div>
              <button type="button" onClick={() => setProduct("assess")} className={"inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-orange-300 px-5 text-sm font-black text-[#291706] shadow-lg hover:from-amber-200 hover:to-orange-200 " + focus}>Lihat Paket Promo <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
            </div>
          </div>

          <div className="mx-auto mt-9 max-w-4xl rounded-2xl border border-slate-700/80 bg-[#111d30]/95 p-3 shadow-2xl shadow-black/25 sm:p-5">
            <div role="group" aria-label="Pilih lini produk" className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-700 bg-[#081322] p-1.5">
              {([["campus", "Campus Core", GraduationCap], ["assess", "Assess Suite", ClipboardCheck]] as const).map(([value, label, Icon]) => (
                <button key={value} type="button" aria-pressed={product === value} onClick={() => setProduct(value)} className={"flex min-h-12 items-center justify-center gap-2 rounded-lg px-2 text-sm font-semibold transition sm:text-base " + (product === value ? "bg-cyan-300 text-[#082033] shadow-lg shadow-cyan-950/30" : "text-slate-300 hover:bg-slate-800") + " " + focus}>
                  <Icon className="h-4 w-4 flex-none" aria-hidden="true" /> {label}{value === "assess" && <span className="rounded-md bg-amber-300 px-1.5 py-0.5 text-[10px] font-black text-[#291706]">−50%</span>}
                </button>
              ))}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:items-end">
              <div>
                <label htmlFor="pricing-scale" className="text-xs font-semibold uppercase tracking-wide text-slate-300">{product === "campus" ? "Jumlah mahasiswa aktif" : "Jumlah peserta aktif"}</label>
                <select id="pricing-scale" value={product === "campus" ? campusIndex : assessIndex} onChange={(event) => product === "campus" ? setCampusIndex(Number(event.target.value)) : setAssessIndex(Number(event.target.value))} className={"mt-2 block h-12 w-full rounded-xl border border-slate-600 bg-[#081322] px-3 text-sm font-semibold text-white " + focus}>
                  {(product === "campus" ? campusTiers : assessTiers).map((tier, index) => <option key={tier.label} value={index}>{tier.label}</option>)}
                </select>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">Periode pembayaran</p>
                <div role="group" aria-label="Periode pembayaran" className="mt-2 grid h-12 grid-cols-2 gap-1 rounded-xl border border-slate-700 bg-[#081322] p-1">
                  <button type="button" aria-pressed={billing === "monthly"} onClick={() => setBilling("monthly")} className={"rounded-lg text-xs font-semibold transition sm:text-sm " + (billing === "monthly" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white") + " " + focus}>Bulanan</button>
                  <button type="button" aria-pressed={billing === "annual"} onClick={() => setBilling("annual")} className={"flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition sm:text-sm " + (billing === "annual" ? "bg-cyan-300/15 text-cyan-100" : "text-slate-300 hover:text-white") + " " + focus}>
                    Tahunan <span className="rounded bg-emerald-300/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">+1 bln</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-7 text-center text-xs text-slate-400" aria-live="polite">{scale} · {billing === "annual" ? "Pembayaran tahunan — 12 bulan, bayar 11" : "Pembayaran bulanan"}</p>
          <div className={"mt-4 grid items-stretch gap-4 sm:gap-5 " + (product === "campus" ? "md:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4")}>
            {plans.map((plan) => <PlanCard key={plan.name} plan={plan} scale={scale} billing={billing} />)}
          </div>
          <p className="mt-5 text-center text-xs leading-5 text-slate-400">Harga estimasi belum termasuk pajak, jasa implementasi awal, pemakaian di luar batas paket, dan layanan khusus. {product === "assess" && "Durasi dan syarat promo dikonfirmasi melalui penawaran resmi."}</p>
          <PriceTable product={product} />
        </div>
      </section>

      {product === "campus" && (
        <section id="rakit-paket" className="border-b border-slate-800 bg-[#0b1626] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300"><BarChart3 className="h-4 w-4" aria-hidden="true" /> Kalkulator modul</span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Rakit paket Anda sendiri.</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-300 sm:text-base">Mulai dari Campus SIAKAD, lalu pilih add-on yang dibutuhkan. Estimasi mengikuti skala institusi dan periode pembayaran di atas.</p>
              <p className="mt-5 rounded-xl border border-slate-700 bg-slate-900/60 p-4 text-xs leading-6 text-slate-300">Kebutuhan SPMI, E-Office, atau Assessment secara mandiri maupun integrasi SIAKAD lain dapat didiskusikan melalui penawaran khusus.</p>
            </div>
            <div className="rounded-2xl border border-cyan-900/70 bg-[#0d1b2d] p-4 shadow-xl shadow-black/20 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-900/70 bg-cyan-950/30 p-4">
                <div><p className="font-semibold text-white">Campus SIAKAD</p><p className="mt-1 text-xs text-slate-400">Fondasi paket · wajib</p></div>
                <span className="text-sm font-bold text-cyan-200">{priceLabel(campus.core, billing)}</span>
              </div>
              <div className="mt-3 grid gap-2.5">
                {campusAddOns.map((addOn) => (
                  <label key={addOn.key} className={"flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition " + (addOns.includes(addOn.key) ? "border-cyan-700/80 bg-cyan-950/20" : "border-slate-700 bg-[#101d30]")}>
                    <input type="checkbox" checked={addOns.includes(addOn.key)} onChange={(event) => setAddOns((current) => event.target.checked ? [...current, addOn.key] : current.filter((key) => key !== addOn.key))} className={"mt-1 h-4 w-4 flex-none accent-cyan-300 " + focus} />
                    <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-white">{addOn.name}</span><span className="mt-1 block text-xs leading-5 text-slate-300">{addOn.note}</span></span>
                    <span className="flex-none text-xs font-bold text-cyan-200 sm:text-sm">{campus[addOn.key] === null ? "Custom" : priceLabel(campus[addOn.key], billing)}</span>
                  </label>
                ))}
              </div>
              <div className="mt-5 rounded-xl border border-slate-700 bg-[#081322] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Estimasi pilihan Anda</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-white tabular-nums" aria-live="polite">{priceLabel(modular, billing)} {modular !== null && <span className="text-sm font-medium text-slate-400">/ {billing === "annual" ? "tahun" : "bulan"}</span>}</p>
                {modular !== null && campus.integrated !== null && modular > campus.integrated && (
                  <p className="mt-2 text-sm leading-6 text-emerald-300">Paket Integrated lebih hemat {formatRupiah(billedPrice(modular - campus.integrated,billing))} / {billing === "annual" ? "tahun" : "bulan"} dan sudah mencakup empat modul.</p>
                )}
                <a href={quoteUrl("Campus SIAKAD" + campusAddOns.filter((addOn) => addOns.includes(addOn.key)).map((addOn) => " + " + addOn.name).join(""), campus.label, billing, modular)} target="_blank" rel="noopener noreferrer" className={"mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-4 text-sm font-bold text-slate-950 hover:bg-cyan-200 " + focus}>Minta penawaran konfigurasi ini <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="border-b border-slate-800 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Layanan pada setiap langganan</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">Bukan sekadar akses aplikasi. Layanan disusun untuk mendukung penggunaan institusi secara berkelanjutan.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {included.map(({ icon: Icon, title, detail }) => <article key={title} className="rounded-2xl border border-slate-700/80 bg-[#0d192a] p-5"><Icon className="h-7 w-7 text-cyan-300" aria-hidden="true" /><h3 className="mt-4 font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{detail}</p></article>)}
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-slate-700 bg-[#0d192a] p-6 sm:p-7">
              <PackageCheck className="h-7 w-7 text-cyan-300" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold">Implementasi & onboarding</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">Biaya jasa penyiapan tenant, konfigurasi, migrasi standar, pelatihan, UAT, dan pendampingan go-live sesuai ruang lingkup.</p>
              <p className="mt-5 text-xs uppercase tracking-wide text-slate-400">Estimasi biaya jasa awal</p>
              <p className="mt-2 text-2xl font-bold text-white tabular-nums">{product === "campus" && campus.setup !== null ? formatRupiah(campus.setup) : "Sesuai kebutuhan"}</p>
              <p className="mt-2 text-xs leading-5 text-slate-400">Terpisah dari langganan. Penyesuaian dan insentif mengikuti penawaran resmi.</p>
            </article>
            <article className="rounded-2xl border border-cyan-700/50 bg-gradient-to-br from-[#11324a] to-[#0d192a] p-6 sm:p-7">
              <ShieldCheck className="h-7 w-7 text-cyan-200" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold">Program Kampus Perintis</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">Bagi institusi yang ingin memulai implementasi bersama DigitalTech, diskusikan kesempatan pendampingan dan penawaran khusus.</p>
              <a href={quoteUrl("Program Kampus Perintis", scale, billing, null)} target="_blank" rel="noopener noreferrer" className={"mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-300/50 bg-cyan-300/10 px-4 py-3 text-sm font-bold text-cyan-100 hover:bg-cyan-300/20 " + focus}>Diskusikan program ini <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            </article>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold tracking-tight">Pertanyaan umum</h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([question, answer]) => <details key={question} className="rounded-xl border border-slate-700/80 bg-[#0e1a2c]"><summary className={"flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-semibold text-white marker:content-none " + focus}>{question}<span aria-hidden="true" className="ml-2 flex-none text-xl text-cyan-300">+</span></summary><p className="border-t border-slate-700/80 px-5 py-4 text-sm leading-7 text-slate-300">{answer}</p></details>)}
          </div>
          <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-cyan-600/40 bg-gradient-to-r from-[#0e3144] to-[#12233f] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div><h2 className="text-2xl font-bold">Temukan paket yang tepat untuk institusi Anda.</h2><p className="mt-2 text-sm leading-6 text-slate-300">Jadwalkan demo dan diskusikan kebutuhan implementasi.</p></div>
            <Link href="/#demo" className={"inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 text-sm font-bold text-slate-950 hover:bg-cyan-200 " + focus}>Jadwalkan Demo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
