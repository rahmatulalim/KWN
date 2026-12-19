import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SimulationBanner } from "@/components/SimulationBanner";
import { SimulationProvider } from "@/components/SimulationProvider";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "TransparEdu — Simulasi Transparansi & Akuntabilitas Anggaran Pendidikan",
  description:
    "Aplikasi simulasi edukatif aliran anggaran kuliah bulanan, evaluasi hak & keadilan mahasiswa, serta akuntabilitas pendidikan tinggi (KK-01 • SDGs 16).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#F8FAFC] text-slate-900">
        <SimulationProvider>
          <SimulationBanner />
          <Suspense
            fallback={
              <div className="h-16 border-b border-slate-200 bg-white" />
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
