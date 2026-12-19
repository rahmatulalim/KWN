"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3, PieChart as PieChartIcon } from "lucide-react";
import {
  calculateCategoryVariance,
  formatCompactIDR,
  formatIDR,
  formatPct,
  formatVariancePct,
} from "@/lib/formatters";
import type { BudgetCategory, DisplayMode } from "@/types/budget";

interface AllocationChartProps {
  categories: BudgetCategory[];
  monthlyTuition: number;
  displayMode: DisplayMode;
  onSelectCategory?: (category: BudgetCategory) => void;
}

interface ChartDatum {
  id: string;
  name: string;
  shortName: string;
  color: string;
  plannedPct: number;
  actualPct: number;
  plannedValue: number;
  actualValue: number;
  plannedIDR: number;
  actualIDR: number;
  variancePct: number;
}

const emptySubscribe = () => () => {};

function shortenName(name: string): string {
  switch (name) {
    case "Hak Akademik & Lab":
      return "Akademik";
    case "Beasiswa & Keadilan":
      return "Beasiswa";
    case "Kesejahteraan & UKM":
      return "UKM";
    case "Operasional & Gedung":
      return "Gedung";
    case "Administrasi & Non-Akademik":
      return "Acara/Adm";
    default:
      return name;
  }
}

interface TooltipEntry {
  payload?: ChartDatum;
}

function CustomChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
}) {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }

  const item = payload[0].payload;
  return (
    <div className="rounded-xl border border-black/[0.08] bg-white p-3 text-xs shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-2 font-semibold text-[#1D1D1F]">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span>{item.name}</span>
      </div>
      <div className="mt-2 space-y-1 text-[#6E6E73] tabular-nums">
        <div className="flex items-center justify-between gap-4">
          <span>Rencana</span>
          <span className="font-medium text-[#1D1D1F]">
            {formatPct(item.plannedPct)} ({formatIDR(item.plannedIDR)})
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span>Terpakai</span>
          <span className="font-medium text-[#1D1D1F]">
            {formatPct(item.actualPct)} ({formatIDR(item.actualIDR)})
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-black/[0.06] pt-1">
          <span>Selisih</span>
          <span
            className={`font-medium ${
              item.variancePct > 0
                ? "text-[#B25000]"
                : item.variancePct < 0
                  ? "text-[#0071E3]"
                  : "text-[#248A3D]"
            }`}
          >
            {formatVariancePct(item.variancePct)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function AllocationChart({
  categories,
  monthlyTuition,
  displayMode,
  onSelectCategory,
}: AllocationChartProps) {
  const [chartView, setChartView] = useState<"bar" | "donut">("bar");
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const data: ChartDatum[] = categories.map((cat) => {
    const calc = calculateCategoryVariance(
      monthlyTuition,
      cat.plannedPct,
      cat.actualPct
    );
    return {
      id: cat.id,
      name: cat.name,
      shortName: shortenName(cat.name),
      color: cat.color,
      plannedPct: cat.plannedPct,
      actualPct: cat.actualPct,
      plannedValue:
        displayMode === "idr" ? Math.round(calc.plannedAmount) : cat.plannedPct,
      actualValue:
        displayMode === "idr" ? Math.round(calc.actualAmount) : cat.actualPct,
      plannedIDR: calc.plannedAmount,
      actualIDR: calc.actualAmount,
      variancePct: calc.variancePct,
    };
  });

  return (
    <div className="rounded-2xl border border-black/[0.06] bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold tracking-tight text-[#1D1D1F]">
            Pembagian Dana
          </h2>
          <p className="text-xs text-[#86868B]">
            Perbandingan rencana awal dengan realisasi.
          </p>
        </div>

        <div
          className="inline-flex rounded-lg bg-black/[0.05] p-0.5"
          role="group"
          aria-label="Jenis grafik alokasi"
        >
          <button
            type="button"
            onClick={() => setChartView("bar")}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
              chartView === "bar"
                ? "bg-white text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                : "text-[#6E6E73] hover:text-[#1D1D1F]"
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Batang</span>
          </button>
          <button
            type="button"
            onClick={() => setChartView("donut")}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
              chartView === "donut"
                ? "bg-white text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                : "text-[#6E6E73] hover:text-[#1D1D1F]"
            }`}
          >
            <PieChartIcon className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Donat</span>
          </button>
        </div>
      </div>

      <div className="mt-4 h-[310px] w-full">
        {!isClient ? (
          <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-400">
            Memuat grafik...
          </div>
        ) : chartView === "bar" ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 12, left: 0, bottom: 16 }}
              barGap={4}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />
              <XAxis
                dataKey="shortName"
                interval={0}
                tickMargin={8}
                tick={{ fill: "#334155", fontSize: 11, fontWeight: 600 }}
                axisLine={{ stroke: "#CBD5E1" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#475569", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(val: number) =>
                  displayMode === "idr" ? formatCompactIDR(val) : `${val}%`
                }
                width={displayMode === "idr" ? 68 : 42}
              />
              <Tooltip content={<CustomChartTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
              />
              <Bar
                dataKey="plannedValue"
                name="Rencana"
                fill="#94A3B8"
                radius={[5, 5, 0, 0]}
                maxBarSize={28}
              />
              <Bar
                dataKey="actualValue"
                name="Terpakai"
                radius={[5, 5, 0, 0]}
                maxBarSize={28}
                onClick={(_entry, index) => {
                  const matched = categories[index];
                  if (matched && onSelectCategory) onSelectCategory(matched);
                }}
                className={onSelectCategory ? "cursor-pointer" : undefined}
              >
                {data.map((item) => (
                  <Cell key={item.id} fill={item.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="actualValue"
                nameKey="name"
                cx="50%"
                cy="46%"
                innerRadius={62}
                outerRadius={98}
                paddingAngle={3}
                onClick={(_entry, index) => {
                  const matched = categories[index];
                  if (matched && onSelectCategory) onSelectCategory(matched);
                }}
                className={onSelectCategory ? "cursor-pointer" : undefined}
              >
                {data.map((item) => (
                  <Cell key={item.id} fill={item.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomChartTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: "12px", paddingTop: "6px" }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <p className="mt-2 text-center text-xs text-slate-500">
        Klik grafik atau kartu di samping untuk melihat rincian pos.
      </p>
    </div>
  );
}
