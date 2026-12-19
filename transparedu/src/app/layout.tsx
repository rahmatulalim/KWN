import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SimulationBanner } from "@/components/SimulationBanner";
import { SimulationProvider } from "@/components/SimulationProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TransparEdu — Simulasi Transparansi Anggaran Pendidikan",
    template: "%s | TransparEdu",
  },
  description:
    "Simulasi edukatif aliran anggaran kuliah bulanan, evaluasi hak & keadilan mahasiswa, serta akuntabilitas pendidikan tinggi (KK-01 · SDGs 16).",
  openGraph: {
    title: "TransparEdu — Simulasi Transparansi Anggaran Pendidikan",
    description:
      "Pantau alokasi UKT bulanan, uji simulasi realokasi anggaran, dan suarakan akuntabilitas kampus.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#F5F5F7] text-[#1D1D1F]">
        <SimulationProvider>
          <SimulationBanner />
          <Suspense
            fallback={
              <div className="h-12 border-b border-[#E5E5EA] bg-white/80" />
            }
          >
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </SimulationProvider>
      </body>
    </html>
  );
}
