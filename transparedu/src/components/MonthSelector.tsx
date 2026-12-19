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
      className="grid grid-cols-2 gap-1 rounded-xl bg-black/[0.05] p-1 sm:grid-cols-3 lg:grid-cols-6"
      role="tablist"
      aria-label="Pilih periode bulan dalam semester"
    >
      {MONTHLY_BUDGET_DATA.map((item) => {
        const isActive = item.month === selectedMonth;
        const summary = summarizeMonthAccountability(item);

        const dotColor =
          summary.overallStatus === "Perlu Klarifikasi"
            ? "bg-[#D70015]"
            : summary.overallStatus === "Menunggu Laporan"
              ? "bg-[#B25000]"
              : "bg-[#248A3D]";

        return (
          <button
            key={item.month}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectMonth(item.month)}
            className={`flex flex-col items-start rounded-lg px-3.5 py-2 text-left transition-all ${
              isActive
                ? "bg-white text-[#1D1D1F] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                : "text-[#6E6E73] hover:text-[#1D1D1F]"
            }`}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className={`text-[13px] whitespace-nowrap ${isActive ? "font-semibold" : "font-medium"}`}>
                {item.label}
              </span>
              <span
                title={`Status: ${summary.overallStatus}`}
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`}
              />
            </div>
            <span className="mt-0.5 text-[11px] text-[#86868B] whitespace-nowrap">
              {item.phaseLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
