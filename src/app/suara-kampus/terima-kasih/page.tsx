import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, MessageSquareText, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/brand";
import { ThankYouActions } from "@/components/suara-kampus/thank-you-actions";

export const metadata: Metadata = {
  title: "Terima Kasih | Suara Kampus Digital 2026",
  description: "Terima kasih telah berpartisipasi dalam Suara Kampus Digital 2026.",
  robots: {
    index: false,
    follow: false,
  },
};

type ThankYouPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const params = await searchParams;
  const id = typeof params.id === "string" && /^SKD26-[A-F0-9]{8}$/.test(params.id) ? params.id : "";
  const earlyAccess = params.early === "1";
  const interview = params.interview === "1";
  const report = params.report === "1";

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-cyan-50/60 to-slate-50 px-5 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex justify-center"><BrandLogo href="/" priority compact /></div>
        <section className="mt-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-cyan-100/70">
          <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-cyan-950 px-6 py-10 text-center text-white sm:px-10">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-300" />
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Suara Kampus Digital 2026</p>
            <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">Terima Kasih. Suara Anda Sudah Kami Terima.</h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">Masukan Anda akan membantu kami memahami apa yang benar-benar dibutuhkan perguruan tinggi dalam proses transformasi digital.</p>
            {id ? <p className="mt-5 font-mono text-sm font-bold text-cyan-200">Response ID: {id}</p> : null}
          </div>

          <div className="p-6 sm:p-10">
            {(earlyAccess || interview || report) ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {earlyAccess ? (
                  <div className="rounded-2xl border border-cyan-100 bg-cyan-50 p-5">
                    <Sparkles className="h-6 w-6 text-cyan-700" />
                    <h2 className="mt-3 font-black text-slate-950">Anda sudah masuk daftar Early Access Campus Core.</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">Tim DigitalTech dapat menghubungi Anda sesuai persetujuan yang diberikan.</p>
                  </div>
                ) : null}
                {interview ? (
                  <div className="rounded-2xl border border-violet-100 bg-violet-50 p-5">
                    <MessageSquareText className="h-6 w-6 text-violet-700" />
                    <h2 className="mt-3 font-black text-slate-950">Tim DigitalTech dapat menghubungi Anda untuk diskusi lanjutan.</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">Diskusi lanjutan direncanakan sekitar 20-30 menit sesuai waktu yang disepakati.</p>
                  </div>
                ) : null}
                {report ? (
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
                    <ClipboardCheck className="h-6 w-6 text-emerald-700" />
                    <h2 className="mt-3 font-black text-slate-950">Kami akan mengabari Anda ketika Campus Digital Readiness Report 2026 tersedia.</h2>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link href="/#campus-core" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">Lihat Preview Campus Core <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/" className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">Kembali ke DigitalTech</Link>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-8">
              <h2 className="text-center text-2xl font-black">Bantu Kami Mendengar Lebih Banyak Suara Kampus</h2>
              <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-6 text-slate-600">Bagikan campaign ini secara sukarela kepada rekan di perguruan tinggi. Tidak ada pembagian otomatis.</p>
              <div className="mt-6"><ThankYouActions /></div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
