"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { AllocationChart } from "@/components/AllocationChart";
import { CategoryDrilldownModal } from "@/components/CategoryDrilldownModal";
import { MonthSelector } from "@/components/MonthSelector";
import { ResearchContextSection } from "@/components/ResearchContextSection";
import { useSimulation } from "@/components/SimulationProvider";
import { StatusBadge } from "@/components/StatusBadge";
import { MONTHLY_BUDGET_DATA } from "@/data/mockBudget";
import {
  TUITION_PRESETS,
  calculateCategoryVariance,
  calculateMonthlyTuition,
  calculateStudentDirectRightShare,
  formatIDR,
  formatPct,
  formatVarianceIDR,
  formatVariancePct,
} from "@/lib/formatters";
import type { BudgetCategory } from "@/types/budget";

export default function HomePage() {
  const {
    semesterTuition,
    setSemesterTuition,
    selectedMonth,
    setSelectedMonth,
    displayMode,
    setDisplayMode,
  } = useSimulation();

  const [activeCategory, setActiveCategory] = useState<BudgetCategory | null>(
    null
  );

  const snapshot = useMemo(
    () =>
      MONTHLY_BUDGET_DATA.find((m) => m.month === selectedMonth) ??
      MONTHLY_BUDGET_DATA[0],
    [selectedMonth]
  );

  const monthlyTuition = calculateMonthlyTuition(semesterTuition);
  const directShare = calculateStudentDirectRightShare(snapshot.categories);
  const directActualIDR = monthlyTuition * (directShare.actualPct / 100);
  const indirectActualPct = Number((100 - directShare.actualPct).toFixed(1));
  const indirectActualIDR = monthlyTuition * (indirectActualPct / 100);

  const handleCloseModal = useCallback(() => {
    setActiveCategory(null);
  }, []);

  const handleCustomTuitionChange = (raw: string) => {
    const digitsOnly = raw.replace(/[^\d]/g, "");
    if (!digitsOnly) {
      setSemesterTuition(0);
      return;
    }
    setSemesterTuition(Number(digitsOnly));
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-8 px-5 pt-8 pb-16 sm:px-8 sm:pt-10 lg:px-12">
      {/* Header & Controls */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
              Alokasi uang kuliah bulan ini
            </h1>
            <p className="mt-1 text-sm text-[#6E6E73]">
              Pilih UKT dan bulan, lalu klik pos anggaran untuk melihat rincian.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-lg border border-black/[0.06] bg-zinc-50 p-0.5 sm:self-auto"
            role="group"
            aria-label="Pilih tampilan Rupiah atau Persentase"
          >
            <button
              type="button"
              onClick={() => setDisplayMode("idr")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                displayMode === "idr"
                  ? "bg-white text-[#1D1D1F] border border-black/[0.06]"
                  : "text-[#6E6E73] hover:text-[#1D1D1F] border border-transparent"
              }`}
            >
              Rupiah
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode("pct")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                displayMode === "pct"
                  ? "bg-white text-[#1D1D1F] border border-black/[0.06]"
                  : "text-[#6E6E73] hover:text-[#1D1D1F] border border-transparent"
              }`}
            >
              Persen
            </button>
          </div>
        </div>

        {/* Clean Controls Bar */}
        <div className="grid gap-5 border-y border-black/[0.06] py-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#6E6E73]">
              UKT per semester
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {TUITION_PRESETS.map((preset) => {
                const isSelected = semesterTuition === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSemesterTuition(preset)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors tabular-nums ${
                      isSelected
                        ? "border-zinc-950 bg-[#0071E3] text-white"
                        : "border-black/[0.06] bg-white text-zinc-700 hover:border-zinc-400 hover:text-[#1D1D1F]"
                    }`}
                  >
                    {formatIDR(preset)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <label
              htmlFor="custom-tuition-input"
              className="block text-xs font-medium text-[#6E6E73]"
            >
              Nominal kustom (per semester)
            </label>
            <div className="mt-2 flex items-center gap-3">
              <div className="relative flex-1">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400">
                  Rp
                </span>
                <input
                  id="custom-tuition-input"
                  type="text"
                  inputMode="numeric"
                  value={
                    semesterTuition > 0
                      ? semesterTuition.toLocaleString("id-ID")
                      : ""
                  }
                  onChange={(e) => handleCustomTuitionChange(e.target.value)}
                  placeholder="10.000.000"
                  className="w-full rounded-md border border-black/[0.06] bg-white py-1.5 pl-8 pr-3 text-sm font-medium text-[#1D1D1F] tabular-nums focus:border-zinc-950 focus:outline-none"
                />
              </div>
              <div className="shrink-0 text-right tabular-nums">
                <p className="text-[11px] text-[#6E6E73]">Per bulan</p>
                <p className="text-sm font-semibold text-[#1D1D1F]">
                  {formatIDR(monthlyTuition)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Month Selector */}
        <div>
          <p className="mb-2 text-xs font-medium text-[#6E6E73]">
            Bulan kuliah
          </p>
          <MonthSelector
            selectedMonth={selectedMonth}
            onSelectMonth={setSelectedMonth}
          />
        </div>
      </section>

      {/* 3-Column Hairline KPI Strip */}
      <section
        aria-label="Ringkasan angka utama"
        className="grid divide-y divide-black/[0.06] rounded-xl border border-black/[0.06] bg-white md:grid-cols-3 md:divide-x md:divide-y-0"
      >
        <div className="p-5">
          <p className="text-xs font-medium text-[#6E6E73]">
            Total bulan ini
          </p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-[#1D1D1F] tabular-nums">
            {formatIDR(monthlyTuition)}
          </p>
          <p className="mt-1 text-xs text-[#6E6E73] tabular-nums">
            {formatIDR(semesterTuition)} ÷ 6 bulan
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-[#6E6E73]">
            Hak mahasiswa langsung
          </p>
          <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
            <p className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
              {formatIDR(directActualIDR)}
            </p>
            <span className="text-xs font-medium text-emerald-700">
              {formatPct(directShare.actualPct)}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#6E6E73]">
            Lab, beasiswa, dan kegiatan mahasiswa
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-[#6E6E73]">
            Gedung &amp; acara
          </p>
          <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
            <p className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
              {formatIDR(indirectActualIDR)}
            </p>
            <span className="text-xs font-medium text-[#6E6E73]">
              {formatPct(indirectActualPct)}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#6E6E73]">
            Listrik gedung, kantor, dan acara kampus
          </p>
        </div>
      </section>

      {/* Chart + Hairline Category Feed */}
      <section className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <AllocationChart
            categories={snapshot.categories}
            monthlyTuition={monthlyTuition}
            displayMode={displayMode}
            onSelectCategory={setActiveCategory}
          />
        </div>

        <div className="lg:col-span-7">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-sm font-semibold text-[#1D1D1F]">
              Pos anggaran · {snapshot.label}
            </h2>
            <span className="text-xs text-[#6E6E73]">
              {snapshot.phaseLabel}
            </span>
          </div>

          <div className="divide-y divide-black/[0.06] rounded-xl border border-black/[0.06] bg-white">
            {snapshot.categories.map((category) => {
              const calc = calculateCategoryVariance(
                monthlyTuition,
                category.plannedPct,
                category.actualPct
              );
              const primaryValue =
                displayMode === "idr"
                  ? formatIDR(calc.actualAmount)
                  : formatPct(category.actualPct);
              const varianceLabel =
                displayMode === "idr"
                  ? formatVarianceIDR(calc.varianceRupiah)
                  : formatVariancePct(calc.variancePct);

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-zinc-50 focus:bg-zinc-50 focus:outline-none"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: category.color }}
                        aria-hidden="true"
                      />
                      <span className="truncate text-sm font-medium text-[#1D1D1F]">
                        {category.name}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6E6E73]">
                      <StatusBadge status={category.status} />
                      <span aria-hidden="true">·</span>
                      <span>
                        {category.isStudentDirectRight
                          ? "Langsung mahasiswa"
                          : "Gedung & acara"}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 tabular-nums">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-[#1D1D1F] sm:text-base">
                        {primaryValue}
                      </p>
                      <p
                        className={`text-xs ${
                          calc.variancePct > 0 && !category.isStudentDirectRight
                            ? "text-amber-700"
                            : calc.variancePct < 0 && category.isStudentDirectRight
                              ? "text-red-700"
                              : "text-emerald-700"
                        }`}
                      >
                        {varianceLabel}
                      </p>
                    </div>
                    <ChevronRight
                      className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-700"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Research Context KK-01 */}
      <ResearchContextSection />

      {/* Next Step Link */}
      <div className="flex justify-end border-t border-black/[0.06] pt-6">
        <Link
          href="/timeline"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0071E3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0077ED]"
        >
          <span>Lanjut ke Cek Masalah</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </Link>
      </div>

      {/* Drill-down modal */}
      <CategoryDrilldownModal
        category={activeCategory}
        month={snapshot.month}
        monthLabel={snapshot.label}
        monthlyTuition={monthlyTuition}
        onClose={handleCloseModal}
      />
    </div>
  );
}
