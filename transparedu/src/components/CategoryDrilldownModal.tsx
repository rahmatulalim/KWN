"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import {
  ArrowRight,
  Layers,
  MessageSquarePlus,
  ShieldCheck,
  X,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import {
  calculateCategoryVariance,
  calculateSubItemAmounts,
  formatIDR,
  formatPct,
  formatVarianceIDR,
  formatVariancePct,
} from "@/lib/formatters";
import type { BudgetCategory } from "@/types/budget";

interface CategoryDrilldownModalProps {
  category: BudgetCategory | null;
  month: number;
  monthLabel: string;
  monthlyTuition: number;
  onClose: () => void;
}

export function CategoryDrilldownModal({
  category,
  month,
  monthLabel,
  monthlyTuition,
  onClose,
}: CategoryDrilldownModalProps) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!category) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [category]);

  useLayoutEffect(() => {
    return () => {
      onCloseRef.current();
    };
  }, []);

  if (!category) return null;

  const summary = calculateCategoryVariance(
    monthlyTuition,
    category.plannedPct,
    category.actualPct
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drilldown-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-black/[0.06] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-black/[0.06] bg-white px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-block h-3 w-3 rounded-full"
                style={{ backgroundColor: category.color }}
              />
              <span className="text-xs font-semibold uppercase tracking-wide text-[#86868B]">
                Rincian Pos • {monthLabel}
              </span>
              <StatusBadge status={category.status} />
            </div>
            <h3
              id="drilldown-title"
              className="mt-1 text-xl font-bold text-[#1D1D1F]"
            >
              {category.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-black/[0.06] p-2 text-[#86868B] transition-colors hover:bg-slate-100 hover:text-[#1D1D1F]"
            aria-label="Tutup rincian"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 p-6">
          <p className="text-sm text-[#6E6E73]">{category.description}</p>

          {/* Summary KPI strip */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-black/[0.06] bg-slate-50 p-3.5">
              <p className="text-xs font-medium text-[#86868B]">
                Rencana ({formatPct(category.plannedPct)})
              </p>
              <p className="mt-1 text-lg font-bold text-[#1D1D1F] tabular-nums">
                {formatIDR(summary.plannedAmount)}
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-[#EFF6FF] p-3.5">
              <p className="text-xs font-medium text-[#0071E3]">
                Terpakai ({formatPct(category.actualPct)})
              </p>
              <p className="mt-1 text-lg font-bold text-[#1D1D1F] tabular-nums">
                {formatIDR(summary.actualAmount)}
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-white p-3.5">
              <p className="text-xs font-medium text-[#86868B]">
                Selisih dari Rencana
              </p>
              <p
                className={`mt-1 text-lg font-bold tabular-nums ${
                  summary.variancePct > 0
                    ? "text-[#D97706]"
                    : summary.variancePct < 0
                      ? "text-[#0071E3]"
                      : "text-[#059669]"
                }`}
              >
                {formatVarianceIDR(summary.varianceRupiah)}
              </p>
              <p className="text-xs text-[#86868B]">
                {formatVariancePct(summary.variancePct)} poin anggaran
              </p>
            </div>
          </div>

          {/* Impact callout (moved here from main cards) */}
          <div
            className={`rounded-xl border p-4 ${
              category.isStudentDirectRight
                ? "border-emerald-200 bg-emerald-50/70"
                : "border-amber-200 bg-amber-50/70"
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-800">
              <ShieldCheck
                className={`h-4 w-4 ${
                  category.isStudentDirectRight
                    ? "text-[#059669]"
                    : "text-[#D97706]"
                }`}
                aria-hidden="true"
              />
              <span>Dampak Nyata untuk Mahasiswa</span>
            </div>
            <p className="mt-1 text-sm text-slate-700">{category.impactText}</p>
          </div>

          {/* Sub-items breakdown */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#1D1D1F]">
              <Layers className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
              <span>Rincian Pengeluaran ({category.subItems.length} item)</span>
            </div>

            <div className="space-y-2.5">
              {category.subItems.map((sub) => {
                const subCalc = calculateSubItemAmounts(
                  summary.plannedAmount,
                  summary.actualAmount,
                  sub
                );

                return (
                  <div
                    key={sub.id}
                    className="rounded-xl border border-black/[0.06] bg-white p-3.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-[#1D1D1F]">
                          {sub.name}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#86868B]">
                          Porsi di pos ini: Rencana{" "}
                          {formatPct(sub.plannedShareOfCategory * 100, 0)} →
                          Terpakai{" "}
                          <strong className="text-slate-800">
                            {formatPct(sub.actualShareOfCategory * 100, 0)}
                          </strong>
                        </p>
                      </div>
                      <div className="text-right tabular-nums">
                        <p className="text-sm font-bold text-[#1D1D1F]">
                          {formatIDR(subCalc.actualAmount)}
                        </p>
                        <p
                          className={`text-xs font-medium ${
                            subCalc.varianceRupiah > 0
                              ? "text-[#D97706]"
                              : subCalc.varianceRupiah < 0
                                ? "text-[#0071E3]"
                                : "text-[#059669]"
                          }`}
                        >
                          {formatVarianceIDR(subCalc.varianceRupiah)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.min(100, sub.actualShareOfCategory * 100)}%`,
                          backgroundColor: category.color,
                        }}
                      />
                    </div>

                    <p className="mt-2 rounded-lg bg-slate-50 px-3 py-1.5 text-xs text-[#6E6E73]">
                      {sub.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] bg-slate-50 px-6 py-4">
          <Link
            href={`/feedback?month=${month}&category=${category.id}`}
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0071E3] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 sm:text-sm"
          >
            <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            <span>Tanyakan Pos Ini di Langkah 4</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:text-sm"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
