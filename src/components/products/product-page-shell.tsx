import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/brand";

const navigation = [
  { label: "Beranda", mobileLabel: "Beranda", href: "/" },
  { label: "Campus Core", mobileLabel: "Campus", href: "/campus-core" },
  { label: "Assess Suite", mobileLabel: "Assess", href: "/assess-suite" },
  { label: "Harga", mobileLabel: "Harga", href: "/pricing" },
  { label: "Suara Kampus", mobileLabel: "Insights", href: "/suara-kampus" },
] as const;

type ProductPage = "campus-core" | "assess-suite" | "pricing";

export function ProductPageHeader({ current }: { current: ProductPage }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <BrandLogo compact priority />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi produk">
          {navigation.map((item) => {
            const isActive = item.href === `/${current}`;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-cyan-50 text-cyan-800"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/#demo"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 sm:px-5"
        >
          <span className="hidden sm:inline">Jadwalkan Demo</span>
          <span className="sm:hidden">Demo</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <nav
        className="overflow-x-auto border-t border-slate-100 px-3 py-2 lg:hidden"
        aria-label="Navigasi produk mobile"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-5 items-center gap-1">
          {navigation.map((item) => {
            const isActive = item.href === `/${current}`;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-1 py-1.5 text-center text-[11px] font-medium transition-colors sm:px-3 sm:text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  isActive ? "bg-cyan-50 text-cyan-800" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {item.mobileLabel}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

export function ProductPageFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <BrandLogo compact />
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
            Education Technology Company yang mengembangkan Campus Core dan Assess Suite untuk
            mendukung proses akademik dan operasional institusi.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-950">Produk</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
            <Link className="hover:text-cyan-700" href="/campus-core">
              Campus Core
            </Link>
            <Link className="hover:text-cyan-700" href="/assess-suite">
              Assess Suite
            </Link>
            <Link className="hover:text-cyan-700" href="/pricing">
              Harga & Paket
            </Link>
            <Link className="hover:text-cyan-700" href="/suara-kampus">
              Suara Kampus 2026
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-950">Kontak Resmi</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
            <a
              href="mailto:admin@digitaltechsolusi.com"
              className="inline-flex items-center gap-2 hover:text-cyan-700"
            >
              <Mail className="h-4 w-4 text-cyan-600" aria-hidden="true" />
              admin@digitaltechsolusi.com
            </a>
            <a
              href="https://wa.me/628139788650"
              className="inline-flex items-center gap-2 hover:text-cyan-700"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              0813-9788-650
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 px-4 py-5 text-center text-xs text-slate-500">
        © 2026 PT DigitalTech Solusi Nusantara. All rights reserved.
      </div>
    </footer>
  );
}

export function ProductSectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-8 text-slate-600">{description}</p> : null}
    </div>
  );
}

export function JourneyFlow({ items, ariaLabel }: { items: readonly string[]; ariaLabel: string }) {
  return (
    <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label={ariaLabel}>
      {items.map((item, index) => (
        <li
          key={item}
          className="group flex min-h-24 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform hover:-translate-y-0.5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-sm font-semibold text-cyan-800">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-sm font-semibold leading-6 text-slate-800">{item}</span>
        </li>
      ))}
    </ol>
  );
}
