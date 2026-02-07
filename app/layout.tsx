import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageTransition from "@/components/page-transition";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "RuangDiri | Portofolio Premium",
    template: "%s | RuangDiri"
  },
  description:
    "Template portofolio premium untuk mahasiswa dan freelancer dengan desain modern, animasi halus, dan data dinamis dari Google Sheets.",
  keywords: ["portofolio", "freelancer", "template", "desain", "ui ux", "pengembang"],
  authors: [{ name: "RuangDiri Studio" }],
  openGraph: {
    title: "RuangDiri | Portofolio Premium",
    description:
      "Portofolio modern dengan data dinamis dari Google Sheets, siap dijual sebagai produk digital.",
    type: "website",
    locale: "id_ID"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${sans.variable} ${display.variable} font-sans`}>
        <div className="relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-32 right-0 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
            <div className="absolute top-40 -left-20 h-72 w-72 rounded-full bg-emerald-100 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.08),_transparent_45%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,_rgba(255,255,255,0.85),_rgba(248,250,252,1))]" />
          </div>
          <Navbar />
          <PageTransition>
            <main className="pb-20 pt-6 sm:pt-10">{children}</main>
          </PageTransition>
          <Footer />
        </div>
      </body>
    </html>
  );
}
