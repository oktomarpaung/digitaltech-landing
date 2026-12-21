import type { Metadata } from "next";
import { ProductPageHeader, ProductPageFooter } from "@/components/products/product-page-shell";
import { PricingExperience } from "@/components/pricing/pricing-experience";

export const metadata: Metadata = {
  title: "Harga & Paket Berlangganan | DigitalTech",
  description: "Paket langganan Campus Core dan DigitalTech Assess Suite. Pilih modul, skala institusi, dan periode pembayaran.",
  robots: process.env.VERCEL_ENV === "production" ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { canonical: "https://digitaltechsolusi.com/pricing" },
};

export default async function PricingPage({ searchParams }: { searchParams: Promise<{ product?: string | string[] }> }) {
  const initialProduct = (await searchParams).product === "assess" ? "assess" : "campus";
  return (
    <div className="min-h-screen bg-[#07101e]">
      <ProductPageHeader current="pricing" />
      <PricingExperience initialProduct={initialProduct} />
      <ProductPageFooter />
    </div>
  );
}
