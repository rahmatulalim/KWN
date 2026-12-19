"use client";

import { MONTHLY_BUDGET_DATA } from "@/data/mockBudget";
import { summarizeMonthAccountability } from "@/lib/formatters";

interface MonthSelectorProps {
  selectedMonth: number;
  onSelectMonth: (month: number) => void;
}

export function MonthSelector({
  selectedMonth,
  onSelectMonth,
}: MonthSelectorProps) {
  return (
    <div
      className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
      role="tablist"
      aria-label="Pilih periode bulan dalam semester"
    >
      {MONTHLY_BUDGET_DATA.map((item) => {
        const isActive = item.month === selectedMonth;
        const summary = summarizeMonthAccountability(item);

        const dotColor =
          summary.overallStatus === "Perlu Klarifikasi"
            ? "bg-[#DC2626]"
            : summary.overallStatus === "Menunggu Laporan"
              ? "bg-[#D97706]"
              : "bg-[#059669]";

        return (
          <button
            key={item.month}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectMonth(item.month)}
            className={`group flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all ${
              isActive
                ? "border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-[#EFF6FF]/60"
            }`}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="text-sm font-bold whitespace-nowrap">
                {item.label}
              </span>
              <span
                title={`Status: ${summary.overallStatus}`}
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                  isActive ? "ring-2 ring-white/80" : ""
                } ${dotColor}`}
              />
            </div>
            <span
              className={`mt-0.5 text-xs whitespace-nowrap ${
                isActive ? "text-blue-100" : "text-slate-500"
              }`}
            >
              {item.phaseLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
