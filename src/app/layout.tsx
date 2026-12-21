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
  // Scenario-only preview; never index hypothetical release positioning.
  robots: { index: false, follow: false },
  title: "DigitalTech Solusi Nusantara | Campus Core & Digital Assessment",
  description:
    "DigitalTech Solusi Nusantara mengembangkan Campus Core dan Assess Suite untuk membantu perguruan tinggi mengintegrasikan proses akademik, pembelajaran, assessment, administrasi, dan layanan kampus.",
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
      "DigitalTech Solusi Nusantara mengembangkan Campus Core dan Assess Suite untuk membantu perguruan tinggi mengintegrasikan proses akademik, pembelajaran, assessment, administrasi, dan layanan kampus.",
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
      "DigitalTech Solusi Nusantara mengembangkan Campus Core dan Assess Suite untuk membantu perguruan tinggi mengintegrasikan proses akademik, pembelajaran, assessment, administrasi, dan layanan kampus.",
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
