import { FlaskConical, ShieldCheck } from "lucide-react";

export function SimulationBanner() {
  return (
    <div className="border-b border-blue-200 bg-[#EFF6FF] text-slate-800">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1D4ED8] px-2.5 py-0.5 text-[11px] font-semibold text-white">
            <FlaskConical className="h-3 w-3" aria-hidden="true" />
            Mode Simulasi Edukatif
          </span>
          <span className="text-slate-700">
            Simulasi alokasi uang kuliah untuk belajar transparansi kampus.
          </span>
        </div>
        <div className="hidden items-center gap-1.5 text-[11px] font-medium text-[#059669] lg:flex">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Kelompok Besar-5 KK-01 • SDGs 16</span>
        </div>
      </div>
    </div>
  );
}
