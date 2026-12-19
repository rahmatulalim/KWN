"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { RotateCcw, SlidersHorizontal, Sparkles } from "lucide-react";
import {
  calculateStudentDirectRightShare,
  formatIDR,
  formatPct,
  formatVarianceIDR,
  formatVariancePct,
} from "@/lib/formatters";
import type { MonthlyBudgetSnapshot } from "@/types/budget";

interface WhatIfSimulatorProps {
  snapshot: MonthlyBudgetSnapshot;
  semesterTuition: number;
}

const emptySubscribe = () => () => {};

interface WhatIfBarDatum {
  name: string;
  sebelum: number;
  sesudah: number;
}

function WhatIfTooltip({
  active,
  payload,
  monthlyTuition,
}: {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    color?: string;
    payload?: WhatIfBarDatum;
  }>;
  monthlyTuition: number;
}) {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }

  const row = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-lg">
      <p className="font-bold text-slate-900">{row.name}</p>
      <div className="mt-1.5 space-y-1 tabular-nums text-slate-700">
        <div className="flex justify-between gap-4">
          <span>Saat Ini:</span>
          <span className="font-semibold">
            {formatPct(row.sebelum)} (
            {formatIDR(monthlyTuition * (row.sebelum / 100))})
          </span>
        </div>
        <div className="flex justify-between gap-4">
          <span>Setelah Diubah:</span>
          <span className="font-semibold text-[#059669]">
            {formatPct(row.sesudah)} (
            {formatIDR(monthlyTuition * (row.sesudah / 100))})
          </span>
        </div>
      </div>
    </div>
  );
}

export function WhatIfSimulator({
  snapshot,
  semesterTuition,
}: WhatIfSimulatorProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const opsCat = snapshot.categories.find((c) => c.id === "operasional-gedung");
  const admCat = snapshot.categories.find(
    (c) => c.id === "administrasi-nonakademik"
  );
  const labCat = snapshot.categories.find((c) => c.id === "akademik-lab");
  const beaCat = snapshot.categories.find((c) => c.id === "beasiswa-keadilan");
  const kesCat = snapshot.categories.find((c) => c.id === "kesejahteraan-ukm");

  const maxOpsShift = Math.min(8, Math.max(0, (opsCat?.actualPct ?? 0) - 8));
  const maxAdmShift = Math.min(10, Math.max(0, (admCat?.actualPct ?? 0) - 4));

  const [opsShiftInput, setOpsShiftInput] = useState<number>(2);
  const [admShiftInput, setAdmShiftInput] = useState<number>(3);
  const [beasiswaRatio, setBeasiswaRatio] = useState<number>(60);

  const opsShift = Math.min(opsShiftInput, maxOpsShift);
  const admShift = Math.min(admShiftInput, maxAdmShift);
  const totalShiftedPct = Number((opsShift + admShift).toFixed(1));

  const addedToBeasiswa = Number(
    ((totalShiftedPct * beasiswaRatio) / 100).toFixed(1)
  );
  const addedToLab = Number((totalShiftedPct - addedToBeasiswa).toFixed(1));

  const monthlyTuition = semesterTuition / 6;
  const baselineDirect = calculateStudentDirectRightShare(snapshot.categories);
  const newDirectPct = Number(
    (baselineDirect.actualPct + totalShiftedPct).toFixed(1)
  );

  const addedMonthlyIDR = monthlyTuition * (totalShiftedPct / 100);
  const addedSemesterIDR = semesterTuition * (totalShiftedPct / 100);

  const chartData: WhatIfBarDatum[] = [
    {
      name: "Akademik",
      sebelum: labCat?.actualPct ?? 0,
      sesudah: Number(((labCat?.actualPct ?? 0) + addedToLab).toFixed(1)),
    },
    {
      name: "Beasiswa",
      sebelum: beaCat?.actualPct ?? 0,
      sesudah: Number(((beaCat?.actualPct ?? 0) + addedToBeasiswa).toFixed(1)),
    },
    {
      name: "UKM",
      sebelum: kesCat?.actualPct ?? 0,
      sesudah: kesCat?.actualPct ?? 0,
    },
    {
      name: "Gedung",
      sebelum: opsCat?.actualPct ?? 0,
      sesudah: Number(((opsCat?.actualPct ?? 0) - opsShift).toFixed(1)),
    },
    {
      name: "Acara/Adm",
      sebelum: admCat?.actualPct ?? 0,
      sesudah: Number(((admCat?.actualPct ?? 0) - admShift).toFixed(1)),
    },
  ];

  const handleReset = () => {
    setOpsShiftInput(0);
    setAdmShiftInput(0);
    setBeasiswaRatio(60);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Slider Simulasi What-If
          </span>
          <h2 className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">
            Coba Ubah Alokasi Anggaran ({snapshot.label})
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Geser slider untuk memindahkan biaya gedung &amp; acara ke hak
            mahasiswa.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-4 lg:col-span-5">
          {/* Slider 1 */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="slider-adm"
                className="text-sm font-bold text-slate-800"
              >
                Kurangi Biaya Acara &amp; Seremonial
              </label>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-[#D97706] tabular-nums">
                -{formatPct(admShift)}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {formatPct(admCat?.actualPct ?? 0)} →{" "}
              <strong className="text-slate-800">
                {formatPct((admCat?.actualPct ?? 0) - admShift)}
              </strong>
            </p>
            <input
              id="slider-adm"
              type="range"
              min={0}
              max={maxAdmShift}
              step={0.5}
              value={admShift}
              onChange={(e) => setAdmShiftInput(Number(e.target.value))}
              className="civic-slider mt-3 w-full"
            />
          </div>

          {/* Slider 2 */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="slider-ops"
                className="text-sm font-bold text-slate-800"
              >
                Hemat Listrik &amp; Operasional Gedung
              </label>
              <span className="rounded-md bg-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700 tabular-nums">
                -{formatPct(opsShift)}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {formatPct(opsCat?.actualPct ?? 0)} →{" "}
              <strong className="text-slate-800">
                {formatPct((opsCat?.actualPct ?? 0) - opsShift)}
              </strong>
            </p>
            <input
              id="slider-ops"
              type="range"
              min={0}
              max={maxOpsShift}
              step={0.5}
              value={opsShift}
              onChange={(e) => setOpsShiftInput(Number(e.target.value))}
              className="civic-slider mt-3 w-full"
            />
          </div>

          {/* Slider 3 */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="slider-ratio"
                className="text-sm font-bold text-slate-800"
              >
                Bagikan Hasil Hemat ke Mahasiswa
              </label>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-[#059669] tabular-nums">
                +{formatPct(totalShiftedPct)}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              <strong>{beasiswaRatio}%</strong> Beasiswa (+
              {formatPct(addedToBeasiswa)}) •{" "}
              <strong>{100 - beasiswaRatio}%</strong> Lab (+
              {formatPct(addedToLab)})
            </p>
            <input
              id="slider-ratio"
              type="range"
              min={0}
              max={100}
              step={5}
              value={beasiswaRatio}
              onChange={(e) => setBeasiswaRatio(Number(e.target.value))}
              className="civic-slider green mt-3 w-full"
            />
          </div>
        </div>

        {/* Live Outcome + Chart */}
        <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">
                Porsi Mahasiswa Awal
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                {formatPct(baselineDirect.actualPct)}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Rencana: {formatPct(baselineDirect.plannedPct)}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs font-semibold text-[#059669]">
                Skor Setelah Diubah
              </p>
              <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                <p className="text-2xl font-bold text-[#059669]">
                  {formatPct(newDirectPct)}
                </p>
                {totalShiftedPct > 0 && (
                  <span className="text-xs font-bold text-emerald-700">
                    ({formatVariancePct(totalShiftedPct)})
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-emerald-800">
                {newDirectPct >= 70
                  ? "Berpihak ke Mahasiswa"
                  : newDirectPct >= 65
                    ? "Cukup Berimbang"
                    : "Perlu Perbaikan"}
              </p>
            </div>

            <div className="rounded-xl border border-blue-200 bg-[#EFF6FF] p-4">
              <p className="text-xs font-semibold text-[#1D4ED8]">
                Tambahan Dana Mahasiswa
              </p>
              <p className="mt-1 text-xl font-bold text-slate-900 tabular-nums">
                {formatVarianceIDR(addedMonthlyIDR)}
                <span className="text-xs font-normal text-slate-600">
                  /bln
                </span>
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#1D4ED8] tabular-nums">
                {formatVarianceIDR(addedSemesterIDR)} / sem
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
              Perbandingan Sebelum vs. Sesudah (%)
            </p>
            <div className="h-[225px] w-full">
              {!isClient ? (
                <div className="flex h-full items-center justify-center rounded-lg bg-slate-50 text-sm text-slate-400">
                  Memuat grafik...
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 8, right: 12, left: -12, bottom: 10 }}
                    barGap={6}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E2E8F0"
                    />
                    <XAxis
                      dataKey="name"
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
                      tickFormatter={(v: number) => `${v}%`}
                    />
                    <Tooltip
                      content={<WhatIfTooltip monthlyTuition={monthlyTuition} />}
                    />
                    <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "6px" }} />
                    <Bar
                      dataKey="sebelum"
                      name="Saat Ini (%)"
                      fill="#94A3B8"
                      radius={[5, 5, 0, 0]}
                      maxBarSize={28}
                    />
                    <Bar
                      dataKey="sesudah"
                      name="Setelah Diubah (%)"
                      fill="#059669"
                      radius={[5, 5, 0, 0]}
                      maxBarSize={28}
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-[#EFF6FF]/80 px-3.5 py-2.5 text-xs text-slate-700">
            <Sparkles
              className="h-4 w-4 shrink-0 text-[#1D4ED8]"
              aria-hidden="true"
            />
            <p>
              Untuk 1.000 mahasiswa, efisiensi {formatPct(totalShiftedPct)} ini
              menambah{" "}
              <strong className="text-[#1D4ED8] tabular-nums">
                {formatIDR(addedSemesterIDR * 1000)}
              </strong>{" "}
              dana beasiswa &amp; lab per semester.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
