"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function ResearchContextSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      aria-labelledby="research-context-heading"
      className="border-t border-black/[0.08] pt-6"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 text-left focus:outline-none"
        aria-expanded={expanded}
      >
        <div>
          <h2
            id="research-context-heading"
            className="text-[15px] font-semibold tracking-tight text-[#1D1D1F]"
          >
            Dasar riset &amp; landasan hukum
          </h2>
          <p className="mt-0.5 text-xs text-[#86868B]">
            Temuan BPK RI 2024, Kajian KPK 2024, dan UU No. 12 Tahun 2012.
          </p>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#86868B] transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {expanded && (
        <div className="mt-5 grid gap-8 border-t border-black/[0.06] pt-5 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold text-[#1D1D1F]">
              Temuan BPK RI (2024)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">
              Pemeriksaan pada 6 PTN-BH (UI, UGM, USU, UB, ITB, Undip) mencatat
              kelebihan pungutan UKT &amp; IPI hingga{" "}
              <span className="font-medium text-[#1D1D1F] tabular-nums">
                Rp742,67 miliar
              </span>
              . Temuan ini bersifat kepatuhan keuangan, bukan otomatis bukti
              pidana korupsi.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#1D1D1F]">
              Kajian KPK (2024)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">
              Menyoroti ketimpangan biaya operasional antar kampus serta
              kerentanan jalur mandiri, sejalan dengan agenda SDGs 16 untuk
              membangun institusi pendidikan yang transparan dan akuntabel.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#1D1D1F]">
              UU No. 12 Tahun 2012
            </h3>
            <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-[#6E6E73]">
              <li>
                <span className="font-medium text-[#1D1D1F]">Pasal 63:</span>{" "}
                Pengelolaan kampus wajib transparan dan akuntabel.
              </li>
              <li>
                <span className="font-medium text-[#1D1D1F]">Pasal 76:</span>{" "}
                Wajib memenuhi hak bantuan mahasiswa kurang mampu.
              </li>
              <li>
                <span className="font-medium text-[#1D1D1F]">Pasal 78:</span>{" "}
                Laporan tahunan wajib dipublikasikan ke publik.
              </li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
