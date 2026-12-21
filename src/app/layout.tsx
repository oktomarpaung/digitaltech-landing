import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://digitaltechsolusi.com"),
  // Index the public marketing site, not protected preview deployments.
  robots: process.env.VERCEL_ENV === "production" ? { index: true, follow: true } : { index: false, follow: false },
  title: "DigitalTech Solusi Nusantara | Campus Core & Digital Assessment",
  description:
    "DigitalTech Solusi Nusantara menyediakan Campus Core dan Assess Suite untuk pengelolaan administrasi digital, penjaminan mutu, akademik, serta asesmen institusi.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  alternates: {
    canonical: "https://digitaltechsolusi.com",
  },
  openGraph: {
    title: "DigitalTech Solusi Nusantara | Campus Core & Digital Assessment",
    description:
      "DigitalTech Solusi Nusantara menyediakan Campus Core dan Assess Suite untuk pengelolaan administrasi digital, penjaminan mutu, akademik, serta asesmen institusi.",
    url: "https://digitaltechsolusi.com",
    siteName: "DigitalTech Solusi Nusantara",
    type: "website",
    images: [
      {
        url: "https://digitaltechsolusi.com/og-digitaltech.png",
        width: 1200,
        height: 630,
        alt: "DigitalTech Solusi Nusantara Campus Core dan Digital Assessment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DigitalTech Solusi Nusantara | Campus Core & Digital Assessment",
    description:
      "DigitalTech Solusi Nusantara menyediakan Campus Core dan Assess Suite untuk pengelolaan administrasi digital, penjaminan mutu, akademik, serta asesmen institusi.",
    images: ["https://digitaltechsolusi.com/og-digitaltech.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
