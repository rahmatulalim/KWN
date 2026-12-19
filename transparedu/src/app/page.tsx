"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Coins,
  Info,
  Layers,
  ShieldCheck,
  Wallet,
} from "lucide-react";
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
    <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 pb-12 sm:px-6 sm:pt-10 lg:px-8">
      {/* 1-line Quick Guide */}
      <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-[#EFF6FF] px-4 py-2.5 text-xs font-semibold text-[#1D4ED8] sm:text-sm">
        <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          Cara pakai: 1. Pilih UKT → 2. Pilih Bulan → 3. Klik salah satu kartu
          untuk lihat rincian
        </span>
      </div>

      {/* Hero + Controls */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
              <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
              Langkah 1 • Cek Uangku
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Ke Mana Uang Kuliahku Bulan Ini?
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Lihat pembagian uang kuliahmu per bulan dan klik tiap pos untuk
              detailnya.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-xl border border-slate-200 bg-slate-50 p-1 lg:self-auto"
            role="group"
            aria-label="Pilih tampilan Rupiah atau Persentase"
          >
            <button
              type="button"
              onClick={() => setDisplayMode("idr")}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                displayMode === "idr"
                  ? "bg-[#1D4ED8] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Rupiah (Rp)
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode("pct")}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                displayMode === "pct"
                  ? "bg-[#1D4ED8] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Persentase (%)
            </button>
          </div>
        </div>

        {/* Tuition Presets & Custom Input */}
        <div className="mt-5 grid gap-4 rounded-xl border border-blue-100 bg-[#EFF6FF]/60 p-4 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wide text-[#1D4ED8]">
              Pilih UKT per Semester
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {TUITION_PRESETS.map((preset) => {
                const isSelected = semesterTuition === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSemesterTuition(preset)}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-bold transition-all tabular-nums sm:text-sm ${
                      isSelected
                        ? "border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-xs"
                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50"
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
              className="block text-xs font-semibold text-slate-700"
            >
              Atau Ketik UKT Sendiri (per Semester)
            </label>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="relative flex-1">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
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
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm font-bold text-slate-900 tabular-nums focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-200 focus:outline-none"
                />
              </div>
              <div className="rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-right tabular-nums">
                <p className="text-[10px] font-semibold uppercase text-slate-500">
                  Per Bulan
                </p>
                <p className="text-xs font-extrabold text-[#1D4ED8] sm:text-sm">
                  {formatIDR(monthlyTuition)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Month Selector */}
        <div className="mt-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
            Pilih Bulan Kuliah (Bulan 1 – Bulan 6)
          </p>
          <MonthSelector
            selectedMonth={selectedMonth}
            onSelectMonth={setSelectedMonth}
          />
        </div>
      </section>

      {/* ONLY 3 Main KPI Cards */}
      <section
        aria-label="Ringkasan 3 angka utama"
        className="grid gap-4 md:grid-cols-3"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Uang Kuliahku Bulan Ini
            </span>
            <Coins className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
            {formatIDR(monthlyTuition)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            Dari {formatIDR(semesterTuition)} dibagi 6 bulan
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-[#059669]">
              Masuk ke Hak Mahasiswa
            </span>
            <ShieldCheck
              className="h-4 w-4 text-[#059669]"
              aria-hidden="true"
            />
          </div>
          <div className="mt-2 flex items-baseline gap-2 tabular-nums">
            <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {formatIDR(directActualIDR)}
            </p>
            <span className="text-sm font-bold text-[#059669]">
              ({formatPct(directShare.actualPct)})
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Lab, beasiswa, dan kegiatan mahasiswa
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Masuk ke Gedung &amp; Acara
            </span>
            <Building2 className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
          </div>
          <div className="mt-2 flex items-baseline gap-2 tabular-nums">
            <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {formatIDR(indirectActualIDR)}
            </p>
            <span className="text-sm font-bold text-slate-600">
              ({formatPct(indirectActualPct)})
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Listrik gedung, kantor, dan acara kampus
          </p>
        </div>
      </section>

      {/* Chart + 5 Compact Category Cards */}
      <section className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <AllocationChart
            categories={snapshot.categories}
            monthlyTuition={monthlyTuition}
            displayMode={displayMode}
            onSelectCategory={setActiveCategory}
          />
        </div>

        <div className="space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              5 Pos Anggaran ({snapshot.label})
            </h2>
            <span className="text-xs font-medium text-slate-500">
              {snapshot.phaseLabel}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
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
                <article
                  key={category.id}
                  onClick={() => setActiveCategory(category)}
                  className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-blue-300 hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="h-3 w-3 shrink-0 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1D4ED8]">
                          {category.name}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={category.status} />
                        <span
                          className={`text-[11px] font-semibold ${
                            category.isStudentDirectRight
                              ? "text-[#059669]"
                              : "text-slate-500"
                          }`}
                        >
                          {category.isStudentDirectRight
                            ? "• Langsung untuk Mahasiswa"
                            : "• Biaya Gedung & Acara"}
                        </span>
                      </div>
                    </div>

                    <div className="text-right tabular-nums">
                      <p className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                        {primaryValue}
                      </p>
                      <p className="text-xs text-slate-500">
                        Selisih dari Rencana:{" "}
                        <strong
                          className={
                            calc.variancePct > 0 &&
                            !category.isStudentDirectRight
                              ? "text-[#D97706]"
                              : calc.variancePct < 0 &&
                                  category.isStudentDirectRight
                                ? "text-[#DC2626]"
                                : "text-[#059669]"
                          }
                        >
                          {varianceLabel}
                        </strong>
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-bold text-[#1D4ED8]">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Lihat Rincian</span>
                    </span>
                    <ChevronRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Research Context KK-01 */}
      <ResearchContextSection />

      {/* Guided Step 2 CTA */}
      <div className="flex justify-end pt-2">
        <Link
          href="/timeline"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1D4ED8] px-6 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-800 sm:w-auto sm:text-base"
        >
          <span>Lanjut Langkah 2: Lihat Bulan yang Bermasalah</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>

      {/* Drill-down modal (includes Impact text) */}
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
