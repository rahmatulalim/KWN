"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { MonthSelector } from "@/components/MonthSelector";
import { useSimulation } from "@/components/SimulationProvider";
import { StatusBadge } from "@/components/StatusBadge";
import { WhatIfSimulator } from "@/components/WhatIfSimulator";
import { MONTHLY_BUDGET_DATA } from "@/data/mockBudget";
import {
  calculateCategoryActualAmount,
  calculateMonthlyTuition,
  calculateStudentDirectRightShare,
  formatIDR,
  formatPct,
  formatVariancePct,
} from "@/lib/formatters";

export default function ScorecardPage() {
  const { semesterTuition, selectedMonth, setSelectedMonth } = useSimulation();

  const snapshot = useMemo(
    () =>
      MONTHLY_BUDGET_DATA.find((m) => m.month === selectedMonth) ??
      MONTHLY_BUDGET_DATA[0],
    [selectedMonth]
  );

  const monthlyTuition = calculateMonthlyTuition(semesterTuition);
  const directShare = calculateStudentDirectRightShare(snapshot.categories);
  const indirectActualPct = Number((100 - directShare.actualPct).toFixed(1));

  const directCategories = snapshot.categories.filter(
    (c) => c.isStudentDirectRight
  );
  const indirectCategories = snapshot.categories.filter(
    (c) => !c.isStudentDirectRight
  );

  const directIDR = monthlyTuition * (directShare.actualPct / 100);
  const indirectIDR = monthlyTuition * (indirectActualPct / 100);

  const fairnessLabel =
    directShare.actualPct >= 70
      ? "Berpihak ke Mahasiswa"
      : directShare.actualPct >= 65
        ? "Cukup Berimbang"
        : "Perlu Perbaikan";

  const fairnessBadgeClass =
    directShare.actualPct >= 70
      ? "border-emerald-200 bg-emerald-50 text-[#059669]"
      : directShare.actualPct >= 65
        ? "border-blue-200 bg-[#EFF6FF] text-[#1D4ED8]"
        : "border-red-200 bg-red-50 text-[#DC2626]";

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 pb-12 sm:px-6 sm:pt-10 lg:px-8">
      {/* Compact Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#059669]">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Langkah 3 • Coba Ubah
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Perbaiki Alokasi Uang Kuliah dengan Slider
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Uji langsung dampak penghematan biaya acara terhadap hak mahasiswa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-blue-200 bg-[#EFF6FF] px-3.5 py-2 text-xs tabular-nums">
              <span className="text-slate-600">UKT Aktif: </span>
              <strong className="text-[#1D4ED8]">
                {formatIDR(semesterTuition)}
              </strong>
            </div>

            {selectedMonth !== 4 && (
              <button
                type="button"
                onClick={() => setSelectedMonth(4)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-[#DC2626] transition-colors hover:bg-red-100"
              >
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Coba Kasus Bulan 4</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-4">
          <MonthSelector
            selectedMonth={selectedMonth}
            onSelectMonth={setSelectedMonth}
          />
        </div>
      </section>

      {/* Skor Keadilan Bar (Top Focus) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Skor Keadilan Saat Ini — {snapshot.label}
            </p>
            <div className="mt-1 flex items-baseline gap-2.5 tabular-nums">
              <span className="text-3xl font-extrabold text-slate-900">
                {formatPct(directShare.actualPct)}
              </span>
              <span className="text-xs text-slate-500 sm:text-sm">
                untuk mahasiswa (Rencana {formatPct(directShare.plannedPct)})
              </span>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-bold ${fairnessBadgeClass}`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{fairnessLabel}</span>
          </span>
        </div>

        <div className="mt-3 flex h-4 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="flex items-center justify-center bg-[#059669] text-[10px] font-bold text-white transition-all duration-300"
            style={{ width: `${directShare.actualPct}%` }}
          >
            {formatPct(directShare.actualPct, 0)} Mahasiswa
          </div>
          <div
            className="flex items-center justify-center bg-[#64748B] text-[10px] font-bold text-white transition-all duration-300"
            style={{ width: `${indirectActualPct}%` }}
          >
            {formatPct(indirectActualPct, 0)} Gedung &amp; Acara
          </div>
        </div>
      </section>

      {/* Interactive What-If Simulator RIGHT AT THE TOP */}
      <WhatIfSimulator
        key={selectedMonth}
        snapshot={snapshot}
        semesterTuition={semesterTuition}
      />

      {/* Compact 2-Group Breakdown Below */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between gap-3 border-b border-emerald-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-[#059669]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  1. Langsung untuk Mahasiswa
                </h2>
                <p className="text-xs text-slate-500">
                  Belanja yang langsung dirasakan mahasiswa.
                </p>
              </div>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-lg font-extrabold text-[#059669]">
                {formatPct(directShare.actualPct)}
              </p>
              <p className="text-xs text-slate-500">{formatIDR(directIDR)}</p>
            </div>
          </div>

          <div className="mt-3 space-y-2.5">
            {directCategories.map((cat) => {
              const actualRp = calculateCategoryActualAmount(
                monthlyTuition,
                cat.actualPct
              );
              const diff = cat.actualPct - cat.plannedPct;
              return (
                <div
                  key={cat.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="font-bold text-slate-900">{cat.name}</span>
                    <StatusBadge status={cat.status} />
                  </div>
                  <div className="text-right tabular-nums">
                    <span className="font-bold text-slate-900">
                      {formatIDR(actualRp)}
                    </span>
                    <span
                      className={`ml-1.5 font-semibold ${
                        diff >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                      }`}
                    >
                      ({formatVariancePct(diff)})
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  2. Biaya Gedung &amp; Acara
                </h2>
                <p className="text-xs text-slate-500">
                  Listrik gedung, kantor, dan acara seremonial.
                </p>
              </div>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-lg font-extrabold text-slate-800">
                {formatPct(indirectActualPct)}
              </p>
              <p className="text-xs text-slate-500">{formatIDR(indirectIDR)}</p>
            </div>
          </div>

          <div className="mt-3 space-y-2.5">
            {indirectCategories.map((cat) => {
              const actualRp = calculateCategoryActualAmount(
                monthlyTuition,
                cat.actualPct
              );
              const diff = cat.actualPct - cat.plannedPct;
              return (
                <div
                  key={cat.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="font-bold text-slate-900">{cat.name}</span>
                    <StatusBadge status={cat.status} />
                  </div>
                  <div className="text-right tabular-nums">
                    <span className="font-bold text-slate-900">
                      {formatIDR(actualRp)}
                    </span>
                    <span
                      className={`ml-1.5 font-semibold ${
                        diff > 0 ? "text-[#D97706]" : "text-[#059669]"
                      }`}
                    >
                      ({formatVariancePct(diff)})
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Guided Step 4 CTA */}
      <div className="flex justify-end pt-2">
        <Link
          href="/feedback"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1D4ED8] px-6 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-800 sm:w-auto sm:text-base"
        >
          <span>Lanjut Langkah 4: Tulis Catatan &amp; Usulan Mahasiswa</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
