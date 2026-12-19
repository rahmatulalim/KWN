import { BookOpenCheck, Scale } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Scale
              className="h-4 w-4 shrink-0 text-[#1D4ED8]"
              aria-hidden="true"
            />
            <span>
              <strong className="text-slate-900">TransparEdu (KK-01)</strong> •
              Mode Simulasi Edukatif untuk Literasi Anggaran &amp; SDGs 16.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <BookOpenCheck
              className="h-4 w-4 shrink-0 text-[#059669]"
              aria-hidden="true"
            />
            <span>Rujukan:</span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
              BPK RI 2024
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
              KPK 2024
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
              UU No. 12/2012 (Pasal 63, 76, 78)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
