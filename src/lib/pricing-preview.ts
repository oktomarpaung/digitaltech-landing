// Draft commercial preview. Rates are in whole IDR; do not publish as an official quotation
// until approved by the Owner and reconciled with product acceptance and operating costs.
export type CampusAddOn = "quality" | "office" | "assessment";
export type Billing = "monthly" | "annual";

type CampusTier = {
  label: string;
  core: number | null;
  quality: number | null;
  office: number | null;
  assessment: number | null;
  integrated: number | null;
  setup: number | null;
};

export const campusTiers: readonly CampusTier[] = [
  { label: "1–500 mahasiswa", core: 3000000, quality: 1000000, office: 1000000, assessment: 1000000, integrated: 5500000, setup: 10000000 },
  { label: "501–1.000 mahasiswa", core: 3500000, quality: 1250000, office: 1250000, assessment: 1250000, integrated: 6500000, setup: 15000000 },
  { label: "1.001–2.000 mahasiswa", core: 4500000, quality: 1500000, office: 1750000, assessment: 1750000, integrated: 8500000, setup: 20000000 },
  { label: "2.001–4.000 mahasiswa", core: 6500000, quality: 2000000, office: 2250000, assessment: 2500000, integrated: 12000000, setup: 30000000 },
  { label: "4.001–7.000 mahasiswa", core: 8500000, quality: 2750000, office: 3000000, assessment: 3500000, integrated: 16000000, setup: 40000000 },
  { label: "7.001–12.000 mahasiswa", core: 11500000, quality: 4000000, office: 4500000, assessment: 5000000, integrated: 22500000, setup: 60000000 },
  { label: "Lebih dari 12.000 mahasiswa", core: null, quality: null, office: null, assessment: null, integrated: null, setup: null },
];

type AssessTier = {
  label: string;
  cbt: number | null;
  osce: number | null;
  tutor: number | null;
  suite: number | null;
};

export const assessTiers: readonly AssessTier[] = [
  { label: "1–500 peserta aktif", cbt: 2250000, osce: 2250000, tutor: 750000, suite: 4000000 },
  { label: "501–1.000 peserta aktif", cbt: 3000000, osce: 3000000, tutor: 1000000, suite: 5500000 },
  { label: "1.001–2.000 peserta aktif", cbt: 4000000, osce: 4000000, tutor: 1250000, suite: 7250000 },
  { label: "Lebih dari 2.000 peserta aktif", cbt: null, osce: null, tutor: null, suite: null },
];

export const ASSESS_PROMO_PERCENT = 50;

export function assessPromoPrice(normal: number | null): number | null {
  return normal === null ? null : Math.round(normal * (100 - ASSESS_PROMO_PERCENT) / 100);
}

export const campusAddOns: readonly { key: CampusAddOn; name: string; note: string }[] = [
  { key: "quality", name: "Campus Quality / SPMI", note: "Penjaminan mutu internal, standar, PPEPP, AMI, dan eviden." },
  { key: "office", name: "Campus Office / E-Office", note: "Persuratan, disposisi, approval, dan arsip digital." },
  { key: "assessment", name: "Campus Assess / Assessment", note: "Bank soal, ujian digital, analisis, dan rekap nilai." },
];

export function formatRupiah(value: number) {
  return "Rp" + Math.round(value).toLocaleString("id-ID");
}

export function billedPrice(monthly: number, billing: Billing) {
  return monthly * (billing === "annual" ? 11 : 1);
}

export function priceLabel(monthly: number | null, billing: Billing) {
  return monthly === null ? "Penawaran khusus" : formatRupiah(billedPrice(monthly, billing));
}

export function quoteUrl(plan: string, scale: string, billing: Billing, monthly: number | null, regularMonthly?: number | null) {
  const period = billing === "annual" ? "Tahunan (12 bulan, bayar 11)" : "Bulanan";
  const estimate = monthly === null ? "Penawaran khusus" : priceLabel(monthly, billing) + (billing === "annual" ? " / tahun" : " / bulan");
  const message = [
    "Halo DigitalTech, saya ingin mendapatkan penawaran resmi.",
    "Paket: " + plan,
    "Skala: " + scale,
    "Pembayaran: " + period,
    "Estimasi tarif: " + estimate,
    ...(regularMonthly != null && monthly != null ? ["Promo Assess Suite " + ASSESS_PROMO_PERCENT + "% dari tarif normal " + priceLabel(regularMonthly, billing) + "; mohon konfirmasi ketentuan promo."] : []),
    "Mohon informasi cakupan, implementasi, kapasitas, dan jadwal demo.",
  ].join("\n");
  return "https://wa.me/628139788650?text=" + encodeURIComponent(message);
}
