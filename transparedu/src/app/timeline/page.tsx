"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from "recharts";
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Filter,
  Table2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useSimulation } from "@/components/SimulationProvider";
import { StatusBadge } from "@/components/StatusBadge";
import { CATEGORY_META, MONTHLY_BUDGET_DATA } from "@/data/mockBudget";
import {
  calculateCategoryVariance,
  calculateMonthlyTuition,
  calculateStudentDirectRightShare,
  formatIDR,
  formatPct,
  formatVarianceIDR,
  formatVariancePct,
  summarizeMonthAccountability,
} from "@/lib/formatters";
import type { TransparencyStatus } from "@/types/budget";

const emptySubscribe = () => () => {};

interface TimelineTrendDatum {
  monthLabel: string;
  phase: string;
  rencanaHak: number;
  realisasiHak: number;
  akademik: number;
  beasiswa: number;
  kesejahteraan: number;
  operasional: number;
  administrasi: number;
}

function TimelineTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    color?: string;
    payload?: TimelineTrendDatum;
  }>;
}) {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }

  const row = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-lg">
      <p className="font-bold text-slate-900">
        {row.monthLabel} — {row.phase}
      </p>
      <div className="mt-2 space-y-1 tabular-nums">
        {payload.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-4 text-slate-700"
          >
            <span className="flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.name}
            </span>
            <span className="font-bold text-slate-900">
              {formatPct(Number(item.value ?? 0))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TimelinePage() {
  const { semesterTuition, setSelectedMonth } = useSimulation();

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [chartType, setChartType] = useState<"trend" | "stacked">("trend");
  const [showTable, setShowTable] = useState<boolean>(false);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [varianceFilter, setVarianceFilter] = useState<
    "all" | "over" | "under" | "attention"
  >("all");

  const monthlyTuition = calculateMonthlyTuition(semesterTuition);

  const trendData: TimelineTrendDatum[] = useMemo(() => {
    return MONTHLY_BUDGET_DATA.map((m) => {
      const direct = calculateStudentDirectRightShare(m.categories);
      const getActual = (id: string) =>
        m.categories.find((c) => c.id === id)?.actualPct ?? 0;

      return {
        monthLabel: m.label,
        phase: m.phaseLabel,
        rencanaHak: direct.plannedPct,
        realisasiHak: direct.actualPct,
        akademik: getActual("akademik-lab"),
        beasiswa: getActual("beasiswa-keadilan"),
        kesejahteraan: getActual("kesejahteraan-ukm"),
        operasional: getActual("operasional-gedung"),
        administrasi: getActual("administrasi-nonakademik"),
      };
    });
  }, []);

  const varianceRows = useMemo(() => {
    const rows: Array<{
      month: number;
      monthLabel: string;
      phaseLabel: string;
      categoryId: string;
      categoryName: string;
      color: string;
      isStudentDirectRight: boolean;
      plannedPct: number;
      actualPct: number;
      plannedIDR: number;
      actualIDR: number;
      variancePct: number;
      varianceIDR: number;
      status: TransparencyStatus;
    }> = [];

    for (const m of MONTHLY_BUDGET_DATA) {
      for (const cat of m.categories) {
        const calc = calculateCategoryVariance(
          monthlyTuition,
          cat.plannedPct,
          cat.actualPct
        );
        rows.push({
          month: m.month,
          monthLabel: m.label,
          phaseLabel: m.phaseLabel,
          categoryId: cat.id,
          categoryName: cat.name,
          color: cat.color,
          isStudentDirectRight: cat.isStudentDirectRight,
          plannedPct: cat.plannedPct,
          actualPct: cat.actualPct,
          plannedIDR: calc.plannedAmount,
          actualIDR: calc.actualAmount,
          variancePct: calc.variancePct,
          varianceIDR: calc.varianceRupiah,
          status: cat.status,
        });
      }
    }

    return rows.filter((row) => {
      if (categoryFilter !== "all" && row.categoryId !== categoryFilter) {
        return false;
      }
      if (varianceFilter === "over" && row.variancePct <= 0) return false;
      if (varianceFilter === "under" && row.variancePct >= 0) return false;
      if (varianceFilter === "attention" && row.status === "Terverifikasi") {
        return false;
      }
      return true;
    });
  }, [categoryFilter, monthlyTuition, varianceFilter]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 pb-12 sm:px-6 sm:pt-10 lg:px-8">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-[#DC2626]">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              Langkah 2 • Cek Masalah
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Kapan Uang Kuliah Bermasalah dalam 1 Semester?
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Pantau bulan mana yang pos gedung dan acaranya membengkak.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 bg-[#EFF6FF] px-4 py-2.5 text-xs tabular-nums">
            <p className="font-semibold text-slate-600">UKT Terpilih</p>
            <p className="text-sm font-extrabold text-[#1D4ED8]">
              {formatIDR(semesterTuition)} / sem
            </p>
            <p className="text-[11px] text-slate-600">
              ({formatIDR(monthlyTuition)} / bulan)
            </p>
          </div>
        </div>
      </section>

      {/* Highlight Box Bulan 4 ABOVE Chart */}
      <section className="rounded-2xl border-2 border-red-300 bg-red-50/70 p-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC2626] text-white">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                Bulan 4 • Perlu Klarifikasi
              </span>
              <h2 className="text-lg font-extrabold text-slate-900">
                Temuan Utama: Biaya Acara &amp; Gedung Membengkak
              </h2>
              <p className="mt-0.5 text-sm text-slate-700">
                Porsi langsung untuk mahasiswa turun dari rencana 68% menjadi{" "}
                <strong className="text-[#DC2626]">61,0%</strong> karena biaya
                acara dan listrik gedung melonjak.
              </p>
            </div>
          </div>

          <Link
            href="/scorecard"
            onClick={() => setSelectedMonth(4)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-red-700 sm:text-sm"
          >
            <span>Perbaiki Bulan 4</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Multi-Month Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Grafik Pergerakan Dana (Bulan 1 – Bulan 6)
            </h2>
            <p className="text-xs text-slate-500">
              {chartType === "trend"
                ? "Bandingkan target rencana vs. realisasi hak mahasiswa tiap bulan."
                : "Pembagian 5 kategori dari total 100% uang kuliah tiap bulan."}
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setChartType("trend")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                chartType === "trend"
                  ? "bg-[#1D4ED8] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Tren Hak Mahasiswa
            </button>
            <button
              type="button"
              onClick={() => setChartType("stacked")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                chartType === "stacked"
                  ? "bg-[#1D4ED8] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Semua Kategori
            </button>
          </div>
        </div>

        <div className="mt-4 h-[300px] w-full">
          {!isClient ? (
            <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-400">
              Memuat grafik...
            </div>
          ) : chartType === "trend" ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={trendData}
                margin={{ top: 12, right: 20, left: -8, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E2E8F0"
                />
                <XAxis
                  dataKey="monthLabel"
                  interval={0}
                  tickMargin={8}
                  tick={{ fill: "#334155", fontSize: 12, fontWeight: 600 }}
                  axisLine={{ stroke: "#CBD5E1" }}
                  tickLine={false}
                />
                <YAxis
                  domain={[50, 80]}
                  tick={{ fill: "#475569", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${v}%`}
                />
                <Tooltip content={<TimelineTooltip />} />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Line
                  type="monotone"
                  dataKey="rencanaHak"
                  name="Rencana Hak Mahasiswa (%)"
                  stroke="#64748B"
                  strokeWidth={2.5}
                  strokeDasharray="5 5"
                  dot={{ r: 4, fill: "#64748B" }}
                />
                <Line
                  type="monotone"
                  dataKey="realisasiHak"
                  name="Terpakai untuk Mahasiswa (%)"
                  stroke="#059669"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "#059669" }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={trendData}
                margin={{ top: 12, right: 20, left: -8, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E2E8F0"
                />
                <XAxis
                  dataKey="monthLabel"
                  interval={0}
                  tickMargin={8}
                  tick={{ fill: "#334155", fontSize: 12, fontWeight: 600 }}
                  axisLine={{ stroke: "#CBD5E1" }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "#475569", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${v}%`}
                />
                <Tooltip content={<TimelineTooltip />} />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar
                  dataKey="akademik"
                  stackId="a"
                  name="Akademik & Lab"
                  fill="#1D4ED8"
                />
                <Bar
                  dataKey="beasiswa"
                  stackId="a"
                  name="Beasiswa"
                  fill="#059669"
                />
                <Bar
                  dataKey="kesejahteraan"
                  stackId="a"
                  name="UKM & Sehat"
                  fill="#0D9488"
                />
                <Bar
                  dataKey="operasional"
                  stackId="a"
                  name="Gedung"
                  fill="#64748B"
                />
                <Bar
                  dataKey="administrasi"
                  stackId="a"
                  name="Acara & Adm"
                  fill="#D97706"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>

      {/* Compact 6-Month Cards */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          Ringkasan Bulan 1 sampai Bulan 6
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MONTHLY_BUDGET_DATA.map((m) => {
            const direct = calculateStudentDirectRightShare(m.categories);
            const statusSummary = summarizeMonthAccountability(m);
            const overBudgetCats = m.categories.filter(
              (c) => c.actualPct > c.plannedPct
            );
            const underBudgetCats = m.categories.filter(
              (c) => c.actualPct < c.plannedPct
            );

            return (
              <article
                key={m.month}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-xs ${
                  statusSummary.overallStatus === "Perlu Klarifikasi"
                    ? "border-red-300 ring-1 ring-red-100"
                    : "border-slate-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#1D4ED8]">
                      {m.label} • {m.phaseLabel}
                    </span>
                    <StatusBadge status={statusSummary.overallStatus} />
                  </div>

                  <h3 className="mt-2 text-sm font-bold text-slate-900">
                    {m.headlineEvent}
                  </h3>

                  <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs tabular-nums">
                    <span className="text-slate-600">Untuk Mahasiswa:</span>
                    <span className="font-bold text-slate-900">
                      {formatPct(direct.actualPct)}{" "}
                      <span
                        className={
                          direct.variancePct >= 0
                            ? "text-[#059669]"
                            : "text-[#DC2626]"
                        }
                      >
                        ({formatVariancePct(direct.variancePct)})
                      </span>
                    </span>
                  </div>

                  <div className="mt-2.5 space-y-1 text-xs">
                    {overBudgetCats.length > 0 && (
                      <p className="flex items-start gap-1.5 text-amber-800">
                        <TrendingUp
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]"
                          aria-hidden="true"
                        />
                        <span>
                          <strong>Pos Membengkak:</strong>{" "}
                          {overBudgetCats
                            .map(
                              (c) =>
                                `${c.name} (${formatVariancePct(
                                  c.actualPct - c.plannedPct
                                )})`
                            )
                            .join(", ")}
                        </span>
                      </p>
                    )}
                    {underBudgetCats.length > 0 && (
                      <p className="flex items-start gap-1.5 text-slate-700">
                        <TrendingDown
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]"
                          aria-hidden="true"
                        />
                        <span>
                          <strong>Pos Berkurang:</strong>{" "}
                          {underBudgetCats
                            .map(
                              (c) =>
                                `${c.name} (${formatVariancePct(
                                  c.actualPct - c.plannedPct
                                )})`
                            )
                            .join(", ")}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Collapsible Accordion for Long 6-Month Table */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-xs">
        <button
          type="button"
          onClick={() => setShowTable((prev) => !prev)}
          aria-expanded={showTable}
          className="flex w-full items-center justify-between gap-3 px-6 py-4 text-left transition-colors hover:bg-slate-50"
        >
          <div className="flex items-center gap-2.5">
            <Table2 className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Lihat Tabel Rincian 6 Bulan
              </h2>
              <p className="text-xs text-slate-500">
                Daftar lengkap pos membengkak dan pos berkurang dari Bulan 1–6.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700">
            {showTable ? "Sembunyikan" : "Buka Tabel"}
            {showTable ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
        </button>

        {showTable && (
          <div className="border-t border-slate-200 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                  Saring:
                </span>
                <select
                  aria-label="Filter kategori"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#1D4ED8] focus:outline-none"
                >
                  <option value="all">Semua Kategori</option>
                  {CATEGORY_META.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter perubahan pos"
                  value={varianceFilter}
                  onChange={(e) =>
                    setVarianceFilter(
                      e.target.value as "all" | "over" | "under" | "attention"
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#1D4ED8] focus:outline-none"
                >
                  <option value="all">Pos Membengkak &amp; Pos Berkurang</option>
                  <option value="over">Hanya Pos Membengkak</option>
                  <option value="under">Hanya Pos Berkurang</option>
                  <option value="attention">
                    Menunggu / Perlu Klarifikasi
                  </option>
                </select>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <th className="px-3.5 py-3 font-semibold">Bulan</th>
                    <th className="px-3.5 py-3 font-semibold">Kategori</th>
                    <th className="px-3.5 py-3 text-right font-semibold">
                      Rencana
                    </th>
                    <th className="px-3.5 py-3 text-right font-semibold">
                      Terpakai
                    </th>
                    <th className="px-3.5 py-3 text-right font-semibold">
                      Selisih dari Rencana
                    </th>
                    <th className="px-3.5 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {varianceRows.map((row) => (
                    <tr
                      key={`${row.month}-${row.categoryId}`}
                      className="hover:bg-slate-50/70"
                    >
                      <td className="px-3.5 py-3">
                        <span className="font-bold text-slate-900">
                          {row.monthLabel}
                        </span>
                        <span className="block text-[11px] text-slate-500">
                          {row.phaseLabel}
                        </span>
                      </td>
                      <td className="px-3.5 py-3">
                        <span className="font-semibold text-slate-900">
                          {row.categoryName}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-right tabular-nums">
                        <span className="font-semibold text-slate-700">
                          {formatPct(row.plannedPct)}
                        </span>
                        <span className="block text-[11px] text-slate-500">
                          {formatIDR(row.plannedIDR)}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-right tabular-nums">
                        <span className="font-bold text-slate-900">
                          {formatPct(row.actualPct)}
                        </span>
                        <span className="block text-[11px] text-slate-500">
                          {formatIDR(row.actualIDR)}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-right tabular-nums">
                        <span
                          className={`font-bold ${
                            row.variancePct > 0 && !row.isStudentDirectRight
                              ? "text-[#D97706]"
                              : row.variancePct < 0 && row.isStudentDirectRight
                                ? "text-[#DC2626]"
                                : "text-[#059669]"
                          }`}
                        >
                          {formatVariancePct(row.variancePct)}
                        </span>
                        <span className="block text-[11px] text-slate-500">
                          {formatVarianceIDR(row.varianceIDR)}
                        </span>
                      </td>
                      <td className="px-3.5 py-3">
                        <StatusBadge status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Guided Step 3 CTA */}
      <div className="flex justify-end pt-2">
        <Link
          href="/scorecard"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#059669] px-6 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 sm:w-auto sm:text-base"
        >
          <span>Lanjut Langkah 3: Simulasikan Perbaikan Anggaran</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
