"use client";

import { useState } from "react";
import {
  AlertCircle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FileWarning,
  Gavel,
  ShieldAlert,
} from "lucide-react";

export function ResearchContextSection() {
  const [expanded, setExpanded] = useState(true);

  return (
    <section
      aria-labelledby="research-context-heading"
      className="rounded-2xl border border-blue-200 bg-white shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#EFF6FF]/60 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1D4ED8] text-white">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Latar Belakang Riset KK-01
            </span>
            <h2
              id="research-context-heading"
              className="text-base font-bold text-slate-900 sm:text-lg"
            >
              Mengapa Transparansi Uang Kuliah Ini Penting?
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-blue-50"
          aria-expanded={expanded}
        >
          <span>{expanded ? "Tutup Ringkasan" : "Lihat Fakta Riset"}</span>
          {expanded ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="grid gap-4 p-5 lg:grid-cols-3">
          {/* BPK RI 2024 */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <FileWarning
                  className="h-4 w-4 shrink-0 text-[#D97706]"
                  aria-hidden="true"
                />
                <span>Temuan BPK RI (2024)</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                Pemeriksaan 6 PTN-BH (UI, UGM, USU, UB, ITB, Undip) menemukan
                kelebihan pungutan UKT &amp; IPI hingga{" "}
                <strong className="text-slate-900">Rp742,67 miliar</strong>.
              </p>
            </div>
            <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-2 text-[11px] text-amber-900">
              <AlertCircle className="mr-1 inline h-3.5 w-3.5" />
              <strong>Catatan:</strong> Bukan otomatis bukti pidana korupsi,
              melainkan temuan kepatuhan keuangan.
            </p>
          </article>

          {/* KPK 2024 */}
          <article className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <ShieldAlert
                className="h-4 w-4 shrink-0 text-[#DC2626]"
                aria-hidden="true"
              />
              <span>Kajian KPK (2024)</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Menyoroti ketimpangan biaya operasional antar kampus serta
              kerentanan jalur mandiri (termasuk kasus suap Unila 2022).
            </p>
            <p className="mt-3 rounded-lg border border-slate-200 bg-white p-2 text-[11px] text-slate-600">
              <strong className="text-slate-800">SDGs 16:</strong> Membangun
              kampus yang transparan, akuntabel, dan antikorupsi.
            </p>
          </article>

          {/* UU No. 12/2012 */}
          <article className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Gavel
                className="h-4 w-4 shrink-0 text-[#059669]"
                aria-hidden="true"
              />
              <span>UU No. 12 Tahun 2012</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
              <li>
                <strong className="text-[#059669]">Pasal 63:</strong>{" "}
                Pengelolaan kampus wajib transparan &amp; akuntabel.
              </li>
              <li>
                <strong className="text-[#059669]">Pasal 76:</strong> Wajib
                penuhi hak beasiswa/bantuan mahasiswa kurang mampu.
              </li>
              <li>
                <strong className="text-[#059669]">Pasal 78:</strong> Laporan
                tahunan kampus wajib dipublikasikan ke publik.
              </li>
            </ul>
          </article>
        </div>
      )}
    </section>
  );
}
