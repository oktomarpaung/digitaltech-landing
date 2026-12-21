import type { Metadata } from "next";
import { ProductPageHeader, ProductPageFooter } from "@/components/products/product-page-shell";
import { PricingExperience } from "@/components/pricing/pricing-experience";

export const metadata: Metadata = {
  title: "Harga & Paket Berlangganan | DigitalTech",
  description: "Preview skenario paket langganan Campus Core dan DigitalTech Assess Suite. Hitung estimasi berdasarkan jumlah mahasiswa aktif, pilihan modul, dan periode pembayaran.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://digitaltechsolusi.com/pricing" },
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#07101e]">
      <ProductPageHeader current="pricing" />
      <PricingExperience />
      <ProductPageFooter />
    </div>
  );
}
