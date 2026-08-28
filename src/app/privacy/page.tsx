import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand";

export const metadata: Metadata = {
  title: "Privacy Notice | DigitalTech Solusi Nusantara",
  description: "Pemberitahuan privasi untuk Suara Kampus Digital 2026.",
  alternates: {
    canonical: "https://digitaltechsolusi.com/privacy",
  },
};

const sections = [
  ["Pengendali data", "PT DigitalTech Solusi Nusantara mengelola data yang dikirim melalui Suara Kampus Digital 2026."],
  ["Data yang dikumpulkan", "Jawaban mengenai profil institusi, sistem digital, masalah, prioritas kebutuhan, serta data kontak hanya jika responden memilih partisipasi lanjutan."],
  ["Tujuan penggunaan", "Data digunakan untuk riset kebutuhan, pertimbangan pengembangan produk, analisis Campus Digital Readiness 2026, dan follow-up yang dipilih secara sukarela."],
  ["Pelaporan agregat", "Hasil publik disajikan secara agregat. Identitas pribadi atau institusi tidak ditampilkan dalam laporan publik tanpa persetujuan tersendiri."],
  ["Kontak dan follow-up", "DigitalTech hanya menghubungi responden yang memilih interview, Early Access, atau laporan dan memberikan persetujuan untuk dihubungi."],
  ["Data yang tidak diminta", "Survei tidak meminta password, NIK, student ID, credential institusi, data kesehatan, atau dokumen rahasia kampus."],
  ["Pertanyaan data", "Untuk pertanyaan, koreksi, atau permintaan terkait data survei, hubungi admin@digitaltechsolusi.com."],
] as const;

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <BrandLogo href="/" priority compact />
        <article className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">Suara Kampus Digital 2026</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Privacy Notice</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">Ringkasan ini menjelaskan cara PT DigitalTech Solusi Nusantara menggunakan data yang diberikan melalui campaign Suara Kampus Digital 2026.</p>
          <div className="mt-10 space-y-5">
            {sections.map(([title, description]) => (
              <section key={title} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <h2 className="text-lg font-black text-slate-950">{title}</h2>
                <p className="mt-2 leading-7 text-slate-600">{description}</p>
              </section>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/suara-kampus#survey" className="inline-flex h-12 items-center justify-center rounded-xl bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">Kembali ke Survei</Link>
            <a href="mailto:admin@digitaltechsolusi.com" className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">admin@digitaltechsolusi.com</a>
          </div>
        </article>
      </div>
    </main>
  );
}
