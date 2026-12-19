"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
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

  const fairnessColor =
    directShare.actualPct >= 70
      ? "text-[#248A3D]"
      : directShare.actualPct >= 65
        ? "text-[#0071E3]"
        : "text-[#D70015]";

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-8 px-5 pt-8 pb-16 sm:px-8 sm:pt-10 lg:px-12">
      {/* Header */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
              Simulasi alokasi ulang
            </h1>
            <p className="mt-1 text-sm text-[#6E6E73]">
              Uji dampak penghematan biaya acara dan gedung terhadap hak mahasiswa.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs tabular-nums">
            <span className="text-[#6E6E73]">
              UKT aktif{" "}
              <strong className="font-semibold text-[#1D1D1F]">
                {formatIDR(semesterTuition)}
              </strong>
            </span>
            {selectedMonth !== 4 && (
              <button
                type="button"
                onClick={() => setSelectedMonth(4)}
                className="font-medium text-[#0071E3] hover:underline"
              >
                Buka kasus Bulan 4
              </button>
            )}
          </div>
        </div>

        <MonthSelector
          selectedMonth={selectedMonth}
          onSelectMonth={setSelectedMonth}
        />
      </section>

      {/* Clean Ratio Bar */}
      <section className="rounded-2xl border border-black/[0.06] bg-white p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-[#6E6E73]">
              Porsi hak mahasiswa · {snapshot.label}
            </p>
            <div className="mt-1 flex items-baseline gap-2.5 tabular-nums">
              <span className="text-3xl font-semibold tracking-tight text-[#1D1D1F]">
                {formatPct(directShare.actualPct)}
              </span>
              <span className="text-xs text-[#6E6E73]">
                rencana {formatPct(directShare.plannedPct)}
              </span>
            </div>
          </div>
          <span className={`text-xs font-medium ${fairnessColor}`}>
            {fairnessLabel}
          </span>
        </div>

        <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-black/[0.06]">
          <div
            className="bg-[#1D1D1F] transition-all duration-300"
            style={{ width: `${directShare.actualPct}%` }}
            title={`Hak mahasiswa ${formatPct(directShare.actualPct)}`}
          />
          <div
            className="bg-[#C7C7CC] transition-all duration-300"
            style={{ width: `${indirectActualPct}%` }}
            title={`Gedung & acara ${formatPct(indirectActualPct)}`}
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#6E6E73] tabular-nums">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#1D1D1F]" />
            Hak mahasiswa ({formatPct(directShare.actualPct)})
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#C7C7CC]" />
            Gedung &amp; acara ({formatPct(indirectActualPct)})
          </span>
        </div>
      </section>

      {/* Interactive Simulator */}
      <WhatIfSimulator
        key={selectedMonth}
        snapshot={snapshot}
        semesterTuition={semesterTuition}
      />

      {/* Two-Column Hairline Breakdown */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-black/[0.06] bg-white">
          <div className="flex items-baseline justify-between border-b border-black/[0.06] px-6 py-4">
            <div>
              <h2 className="text-[15px] font-semibold text-[#1D1D1F]">
                Langsung untuk mahasiswa
              </h2>
              <p className="text-xs text-[#6E6E73]">Akademik, beasiswa, dan kegiatan</p>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-sm font-semibold text-[#1D1D1F]">
                {formatPct(directShare.actualPct)}
              </p>
              <p className="text-[11px] text-[#6E6E73]">{formatIDR(directIDR)}</p>
            </div>
          </div>

          <div className="divide-y divide-black/[0.06]">
            {directCategories.map((cat) => {
              const actualRp = calculateCategoryActualAmount(monthlyTuition, cat.actualPct);
              const diff = cat.actualPct - cat.plannedPct;
              return (
                <div
                  key={cat.id}
                  className="flex items-center justify-between gap-4 px-6 py-3.5 text-sm"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="truncate font-medium text-[#1D1D1F]">{cat.name}</span>
                    </div>
                    <div className="mt-0.5 pl-4">
                      <StatusBadge status={cat.status} />
                    </div>
                  </div>
                  <div className="shrink-0 text-right tabular-nums">
                    <p className="font-medium text-[#1D1D1F]">{formatIDR(actualRp)}</p>
                    <p
                      className={`text-xs ${
                        diff >= 0 ? "text-[#248A3D]" : "text-[#D70015]"
                      }`}
                    >
                      {formatVariancePct(diff)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-white">
          <div className="flex items-baseline justify-between border-b border-black/[0.06] px-6 py-4">
            <div>
              <h2 className="text-[15px] font-semibold text-[#1D1D1F]">
                Gedung &amp; acara
              </h2>
              <p className="text-xs text-[#6E6E73]">Operasional, kantor, dan seremonial</p>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-sm font-semibold text-[#1D1D1F]">
                {formatPct(indirectActualPct)}
              </p>
              <p className="text-[11px] text-[#6E6E73]">{formatIDR(indirectIDR)}</p>
            </div>
          </div>

          <div className="divide-y divide-black/[0.06]">
            {indirectCategories.map((cat) => {
              const actualRp = calculateCategoryActualAmount(monthlyTuition, cat.actualPct);
              const diff = cat.actualPct - cat.plannedPct;
              return (
                <div
                  key={cat.id}
                  className="flex items-center justify-between gap-4 px-6 py-3.5 text-sm"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="truncate font-medium text-[#1D1D1F]">{cat.name}</span>
                    </div>
                    <div className="mt-0.5 pl-4">
                      <StatusBadge status={cat.status} />
                    </div>
                  </div>
                  <div className="shrink-0 text-right tabular-nums">
                    <p className="font-medium text-[#1D1D1F]">{formatIDR(actualRp)}</p>
                    <p
                      className={`text-xs ${
                        diff > 0 ? "text-[#B25000]" : "text-[#248A3D]"
                      }`}
                    >
                      {formatVariancePct(diff)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Next Step */}
      <div className="flex justify-end border-t border-black/[0.06] pt-6">
        <Link
          href="/feedback"
          className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0077ED]"
        >
          <span>Lanjut ke Suarakan</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
