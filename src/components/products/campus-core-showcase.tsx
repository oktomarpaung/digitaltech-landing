"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, BadgeCheck, Check, ClipboardCheck, FileCheck2, GraduationCap, ShieldCheck, Network, LockKeyhole, Layers3, Workflow, Inbox, Send, Archive, BookOpenCheck, ListChecks, CalendarDays, ChartNoAxesCombined } from "lucide-react";
import { readyCampusModules } from "@/lib/campus-core-marketing-preview";

const content = {
  office: {
    icon: FileCheck2,
    color: "text-cyan-200",
    label: "E-Office",
    subtitle: "Digital Document Workflow",
    headline: "Kelola dokumen tanpa sekat.",
    description: "Persuratan, disposisi, persetujuan, dan arsip dalam alur kerja yang terstruktur.",
    steps: [
      { icon: Inbox, title: "Surat masuk", desc: "Registrasi dokumen" },
      { icon: Send, title: "Disposisi", desc: "Penugasan & distribusi" },
      { icon: BadgeCheck, title: "Persetujuan", desc: "Verifikasi & approval" },
      { icon: Archive, title: "Arsip digital", desc: "Penyimpanan terpusat" },
    ],
    features: ["Persuratan digital", "Disposisi & approval", "Arsip & pelacakan"],
  },
  quality: {
    icon: ShieldCheck,
    color: "text-violet-200",
    label: "SPMI / Quality",
    subtitle: "Quality Assurance Workflow",
    headline: "Mutu terukur. Bukti terhubung.",
    description: "Kelola standar mutu, pelaksanaan, evaluasi, pengendalian, dan peningkatan.",
    steps: [
      { icon: ListChecks, title: "Standar mutu", desc: "Penetapan indikator" },
      { icon: BookOpenCheck, title: "Pelaksanaan", desc: "Rekam eviden" },
      { icon: ClipboardCheck, title: "Evaluasi", desc: "Audit mutu internal" },
      { icon: ChartNoAxesCombined, title: "Peningkatan", desc: "Tindak lanjut CAPA" },
    ],
    features: ["PPEPP", "Audit mutu internal", "Manajemen eviden"],
  },
  siakad: {
    icon: GraduationCap,
    color: "text-blue-200",
    label: "SIAKAD",
    subtitle: "Academic Management Workflow",
    headline: "Akademik dalam satu alur.",
    description: "Hubungkan data akademik, rencana studi, kelas, penilaian, dan riwayat hasil belajar.",
    steps: [
      { icon: Network, title: "Data akademik", desc: "Master & kurikulum" },
      { icon: CalendarDays, title: "Rencana studi", desc: "KRS & kelas" },
      { icon: ClipboardCheck, title: "Penilaian", desc: "Rekap nilai" },
      { icon: FileCheck2, title: "Hasil studi", desc: "KHS & transkrip" },
    ],
    features: ["KRS & kelas", "Kurikulum", "Nilai & transkrip"],
  },
  assess: {
    icon: ClipboardCheck,
    color: "text-emerald-200",
    label: "Assessment",
    subtitle: "Academic Assessment Workflow",
    headline: "Asesmen yang terstruktur.",
    description: "Kelola asesmen akademik, peserta, pelaksanaan, serta hasil penilaian.",
    steps: [
      { icon: BookOpenCheck, title: "Bank soal", desc: "Persiapan asesmen" },
      { icon: CalendarDays, title: "Jadwal", desc: "Kelas & peserta" },
      { icon: ClipboardCheck, title: "Pelaksanaan", desc: "Evaluasi akademik" },
      { icon: ChartNoAxesCombined, title: "Hasil", desc: "Rekap & analisis" },
    ],
    features: ["Bank soal", "Ujian digital", "Analisis & hasil"],
  },
} as const;

type ModuleKey = keyof typeof content;
const showcaseModules = readyCampusModules.filter((module): module is Extract<(typeof readyCampusModules)[number], { key: ModuleKey }> => module.key in content);

export function CampusCoreShowcase() {
  const [active, setActive] = useState<ModuleKey>("office");
  const current = content[active];
  const ActiveIcon = current.icon;
  return (
    <div className="relative min-w-0">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-12 bg-[radial-gradient(ellipse_at_25%_40%,rgba(6,182,212,.25),transparent_45%),radial-gradient(ellipse_at_90%_70%,rgba(124,58,237,.18),transparent_50%)] blur-2xl" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-cyan-300/25 bg-[#0a192b]/95 p-3 shadow-[0_30px_110px_rgba(0,0,0,0.5),0_0_50px_rgba(34,211,238,0.08)] backdrop-blur-xl sm:p-5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-700/70 px-1 pb-4 sm:px-2">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-200"><Layers3 className="h-5 w-5" aria-hidden="true" /></div>
            <div className="min-w-0">
              <p className="font-bold tracking-tight text-white">Campus Core</p>
              <p className="text-[11px] leading-4 text-slate-400">Integrated University Platform</p>
            </div>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2.5 py-1.5 text-[10px] font-bold text-emerald-200"><BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> 4 modul</span>
        </div>
        <div role="group" aria-label="Pilih modul Campus Core" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {showcaseModules.map((module) => {
            const item = content[module.key];
            const Icon = item.icon;
            const selected = active === module.key;
            return (
              <button key={module.key} type="button" aria-pressed={selected} onClick={() => setActive(module.key)}
                className={"group relative flex min-h-[68px] min-w-0 flex-col items-start justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 " + (selected ? "border-cyan-300/65 bg-gradient-to-br from-cyan-400/20 to-cyan-900/15 text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.15)]" : "border-slate-700/80 bg-[#0b1728] text-slate-300 hover:border-cyan-300/50 hover:bg-slate-800")}>
                <Icon className={"h-5 w-5 " + item.color} aria-hidden="true" />
                <span className="text-xs font-bold leading-4">{module.label}</span>
                {selected && <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_9px_#67e8f9]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
        <div aria-live="polite" className="mt-3 overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#102943] via-[#111e32] to-[#0b1728]">
          <div className="border-b border-slate-700/60 p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,.12)]"><ActiveIcon className="h-6 w-6" aria-hidden="true" /></span>
              <div>
                <p className="text-sm font-bold text-white">{current.label}</p>
                <p className="mt-0.5 text-[11px] text-slate-300">{current.subtitle}</p>
              </div>
            </div>
            <p className="mt-4 text-2xl font-black leading-tight tracking-tight text-white">{current.headline}</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">{current.description}</p>
          </div>
          <div className="p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="flex items-center gap-2 text-xs font-semibold text-cyan-200"><Workflow className="h-4 w-4" aria-hidden="true" /> Alur kerja modul</p>
              <span className="text-[10px] text-slate-400">Ilustrasi workflow</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {current.steps.map(({ icon: Icon, title, desc }, index) => (
                <div key={title} className="relative min-w-0 rounded-xl border border-slate-600/65 bg-[#081522]/90 p-3 transition hover:border-cyan-400/60">
                  <div className="flex items-center justify-between gap-1">
                    <Icon className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    {index !== current.steps.length - 1 ? <ArrowDownRight className="h-3.5 w-3.5 text-cyan-400/70" aria-hidden="true" /> : <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />}
                  </div>
                  <p className="mt-2 text-xs font-bold text-slate-100">{title}</p>
                  <p className="mt-1 text-[11px] leading-4 text-slate-400">{desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {current.features.map((feature) => <span key={feature} className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-2 py-1 text-[10px] font-medium text-cyan-100">{feature}</span>)}
            </div>
          </div>
          <Link href={"#modul-" + active} className="flex min-h-12 items-center justify-between gap-2 border-t border-slate-700/60 bg-white/[0.025] px-4 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-300 sm:px-5">
            Detail {current.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-cyan-300/15 bg-[#0c1a2b] px-3 py-3 sm:px-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/5 text-cyan-200"><Network className="h-5 w-5" aria-hidden="true" /></div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-white">Shared Data Foundation</p>
            <p className="text-[11px] leading-5 text-slate-400">Satu sumber data · integrasi lintas modul</p>
          </div>
          <LockKeyhole className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
