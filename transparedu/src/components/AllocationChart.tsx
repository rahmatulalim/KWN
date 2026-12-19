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
    <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-lg">
      <div className="flex items-center gap-2 font-bold text-slate-900">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span>{item.name}</span>
      </div>
      <div className="mt-2 space-y-1 text-slate-700 tabular-nums">
        <div className="flex items-center justify-between gap-4">
          <span>Rencana:</span>
          <span className="font-semibold">
            {formatPct(item.plannedPct)} ({formatIDR(item.plannedIDR)})
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span>Terpakai:</span>
          <span className="font-semibold text-slate-900">
            {formatPct(item.actualPct)} ({formatIDR(item.actualIDR)})
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-1">
          <span>Selisih dari Rencana:</span>
          <span
            className={`font-semibold ${
              item.variancePct > 0
                ? "text-[#D97706]"
                : item.variancePct < 0
                  ? "text-[#1D4ED8]"
                  : "text-[#059669]"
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
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
            Grafik Pembagian Dana
          </h2>
          <p className="text-xs text-slate-500">
            Bandingkan rencana awal dengan dana yang benar-benar terpakai.
          </p>
        </div>

        <div
          className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1"
          role="group"
          aria-label="Jenis grafik alokasi"
        >
          <button
            type="button"
            onClick={() => setChartView("bar")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              chartView === "bar"
                ? "bg-[#1D4ED8] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Batang</span>
          </button>
          <button
            type="button"
            onClick={() => setChartView("donut")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              chartView === "donut"
                ? "bg-[#1D4ED8] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <PieChartIcon className="h-3.5 w-3.5" aria-hidden="true" />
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
