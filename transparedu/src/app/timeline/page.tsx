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
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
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
    <div className="rounded-xl border border-black/[0.06] bg-white p-3 text-xs shadow-lg">
      <p className="font-bold text-[#1D1D1F]">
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
            <span className="font-bold text-[#1D1D1F]">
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
    <div className="mx-auto w-full max-w-[1440px] space-y-8 px-5 pt-8 pb-16 sm:px-8 sm:pt-10 lg:px-12">
      {/* Header */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
            Pergerakan dana 1 semester
          </h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Pantau bulan ketika pos gedung dan acara membengkak.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E6E73] tabular-nums">
          <span>
            <strong className="font-semibold text-[#1D1D1F]">
              {formatIDR(semesterTuition)}
            </strong>{" "}
            / sem · {formatIDR(monthlyTuition)} / bln
          </span>
          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const header = "Bulan,Fase,Kategori,Rencana (%),Terpakai (%),Selisih (%),Status\n";
                const body = varianceRows
                  .map(
                    (r) =>
                      `"${r.monthLabel}","${r.phaseLabel}","${r.categoryName}",${r.plannedPct},${r.actualPct},${r.variancePct},"${r.status}"`
                  )
                  .join("\n");
                const blob = new Blob([header + body], {
                  type: "text/csv;charset=utf-8;",
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "ringkasan-anggaran-transparedu.csv";
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="rounded-full border border-[#D2D2D7] bg-white px-3 py-1.5 text-xs font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.03]"
            >
              Unduh CSV
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-full border border-[#D2D2D7] bg-white px-3 py-1.5 text-xs font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.03]"
            >
              Cetak / PDF
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Highlight Strip for Bulan 4 */}
      <section className="flex flex-col gap-3 rounded-2xl border border-black/[0.06] bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#D70015]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D70015]" aria-hidden="true" />
            <span>Bulan 4 · Perlu Klarifikasi</span>
          </div>
          <p className="text-sm text-[#1D1D1F]">
            Porsi hak mahasiswa turun dari rencana 68% menjadi{" "}
            <strong className="font-semibold tabular-nums">61,0%</strong> karena biaya acara dan gedung melonjak.
          </p>
        </div>

        <Link
          href="/scorecard"
          onClick={() => setSelectedMonth(4)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0077ED]"
        >
          <span>Perbaiki Bulan 4</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </section>

      {/* Multi-Month Chart */}
      <section className="rounded-2xl border border-black/[0.06] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[15px] font-semibold text-[#1D1D1F]">
              Tren alokasi (Bulan 1 – Bulan 6)
            </h2>
            <p className="text-xs text-[#6E6E73]">
              {chartType === "trend"
                ? "Target rencana dibanding realisasi hak mahasiswa."
                : "Komposisi 5 kategori dari total 100% uang kuliah."}
            </p>
          </div>

          <div className="inline-flex rounded-lg bg-black/[0.05] p-0.5">
            <button
              type="button"
              onClick={() => setChartType("trend")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                chartType === "trend"
                  ? "bg-white text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                  : "text-[#6E6E73] hover:text-[#1D1D1F]"
              }`}
            >
              Tren hak mahasiswa
            </button>
            <button
              type="button"
              onClick={() => setChartType("stacked")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                chartType === "stacked"
                  ? "bg-white text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                  : "text-[#6E6E73] hover:text-[#1D1D1F]"
              }`}
            >
              Semua kategori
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

      {/* Clean 6-Month Overview Grid */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[15px] font-semibold text-[#1D1D1F]">
            Ringkasan per bulan
          </h2>
          <span className="text-xs text-[#6E6E73]">Bulan 1 – Bulan 6</span>
        </div>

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
            const isCritical = statusSummary.overallStatus === "Perlu Klarifikasi";

            return (
              <article
                key={m.month}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition-colors ${
                  isCritical
                    ? "border-[#D70015]/30"
                    : "border-black/[0.06]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#6E6E73]">
                      {m.label} · {m.phaseLabel}
                    </span>
                    <StatusBadge status={statusSummary.overallStatus} />
                  </div>

                  <h3 className="mt-2 text-sm font-semibold leading-snug text-[#1D1D1F]">
                    {m.headlineEvent}
                  </h3>

                  {/* Clean metric + micro bar */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex items-baseline justify-between text-xs tabular-nums">
                      <span className="text-[#6E6E73]">Hak mahasiswa</span>
                      <span className="font-semibold text-[#1D1D1F]">
                        {formatPct(direct.actualPct)}{" "}
                        <span
                          className={`font-medium ${
                            direct.variancePct >= 0
                              ? "text-[#248A3D]"
                              : "text-[#D70015]"
                          }`}
                        >
                          ({formatVariancePct(direct.variancePct)})
                        </span>
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/[0.06]">
                      <div
                        className={`h-full rounded-full ${
                          isCritical ? "bg-[#D70015]" : "bg-[#1D1D1F]"
                        }`}
                        style={{ width: `${direct.actualPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Concise delta list */}
                  <div className="mt-4 space-y-1.5 border-t border-black/[0.06] pt-3 text-xs leading-relaxed text-[#6E6E73]">
                    {overBudgetCats.length > 0 && (
                      <p>
                        <span className="font-medium text-[#B25000]">Naik:</span>{" "}
                        {overBudgetCats
                          .map(
                            (c) =>
                              `${c.name} (${formatVariancePct(
                                c.actualPct - c.plannedPct
                              )})`
                          )
                          .join(", ")}
                      </p>
                    )}
                    {underBudgetCats.length > 0 && (
                      <p>
                        <span className="font-medium text-[#1D1D1F]">Turun:</span>{" "}
                        {underBudgetCats
                          .map(
                            (c) =>
                              `${c.name} (${formatVariancePct(
                                c.actualPct - c.plannedPct
                              )})`
                          )
                          .join(", ")}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Collapsible 6-Month Table */}
      <section className="rounded-2xl border border-black/[0.06] bg-white">
        <button
          type="button"
          onClick={() => setShowTable((prev) => !prev)}
          aria-expanded={showTable}
          className="flex w-full items-center justify-between gap-3 px-6 py-4 text-left transition-colors hover:bg-black/[0.02]"
        >
          <div>
            <h2 className="text-[15px] font-semibold text-[#1D1D1F]">
              Tabel rincian 6 bulan
            </h2>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Perbandingan lengkap rencana, realisasi, dan selisih per pos.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0071E3]">
            <span>{showTable ? "Tutup" : "Lihat tabel"}</span>
            {showTable ? (
              <ChevronUp className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </span>
        </button>

        {showTable && (
          <div className="border-t border-black/[0.06] p-6">
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter kategori"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded-md border border-[#D2D2D7] bg-white px-2.5 py-1.5 text-xs text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
              >
                <option value="all">Semua kategori</option>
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
                className="rounded-md border border-[#D2D2D7] bg-white px-2.5 py-1.5 text-xs text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
              >
                <option value="all">Semua perubahan</option>
                <option value="over">Hanya pos naik</option>
                <option value="under">Hanya pos turun</option>
                <option value="attention">Menunggu / Perlu klarifikasi</option>
              </select>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-black/[0.08] text-xs text-[#6E6E73]">
                    <th className="py-3 pr-4 font-medium">Bulan</th>
                    <th className="px-4 py-3 font-medium">Kategori</th>
                    <th className="px-4 py-3 text-right font-medium">Rencana</th>
                    <th className="px-4 py-3 text-right font-medium">Terpakai</th>
                    <th className="px-4 py-3 text-right font-medium">Selisih</th>
                    <th className="py-3 pl-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06]">
                  {varianceRows.map((row) => (
                    <tr
                      key={`${row.month}-${row.categoryId}`}
                      className="hover:bg-black/[0.015]"
                    >
                      <td className="py-3 pr-4">
                        <span className="font-medium text-[#1D1D1F]">
                          {row.monthLabel}
                        </span>
                        <span className="block text-[11px] text-[#6E6E73]">
                          {row.phaseLabel}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-medium text-[#1D1D1F]">
                        {row.categoryName}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        <span className="text-[#1D1D1F]">
                          {formatPct(row.plannedPct)}
                        </span>
                        <span className="block text-[11px] text-[#6E6E73]">
                          {formatIDR(row.plannedIDR)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        <span className="font-medium text-[#1D1D1F]">
                          {formatPct(row.actualPct)}
                        </span>
                        <span className="block text-[11px] text-[#6E6E73]">
                          {formatIDR(row.actualIDR)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        <span
                          className={`font-medium ${
                            row.variancePct > 0 && !row.isStudentDirectRight
                              ? "text-[#B25000]"
                              : row.variancePct < 0 && row.isStudentDirectRight
                                ? "text-[#D70015]"
                                : "text-[#248A3D]"
                          }`}
                        >
                          {formatVariancePct(row.variancePct)}
                        </span>
                        <span className="block text-[11px] text-[#6E6E73]">
                          {formatVarianceIDR(row.varianceIDR)}
                        </span>
                      </td>
                      <td className="py-3 pl-4">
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

      {/* Compact Next Step CTA */}
      <div className="flex justify-end border-t border-black/[0.06] pt-6">
        <Link
          href="/scorecard"
          className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0077ED]"
        >
          <span>Lanjut ke Coba Ubah</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
