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
    <div className="rounded-xl border border-black/[0.08] bg-white p-3 text-xs shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
      <p className="font-semibold text-[#1D1D1F]">{row.name}</p>
      <div className="mt-1.5 space-y-1 text-[#6E6E73] tabular-nums">
        <div className="flex justify-between gap-4">
          <span>Saat ini</span>
          <span className="font-medium text-[#1D1D1F]">
            {formatPct(row.sebelum)} (
            {formatIDR(monthlyTuition * (row.sebelum / 100))})
          </span>
        </div>
        <div className="flex justify-between gap-4">
          <span>Simulasi</span>
          <span className="font-medium text-[#0071E3]">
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
      name: "Acara",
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
    <div className="rounded-2xl border border-black/[0.06] bg-white p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/[0.06] pb-4">
        <div>
          <h2 className="text-[15px] font-semibold text-[#1D1D1F]">
            Simulator realokasi anggaran
          </h2>
          <p className="mt-0.5 text-xs text-[#86868B]">
            Geser persentase penghematan untuk melihat tambahan hak mahasiswa.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-medium text-[#0071E3] hover:underline"
        >
          Reset
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <div className="flex items-baseline justify-between text-xs">
              <label htmlFor="slider-ops" className="font-medium text-[#1D1D1F]">
                Hemat operasional gedung
              </label>
              <span className="font-semibold text-[#1D1D1F] tabular-nums">
                -{formatPct(opsShift)}
              </span>
            </div>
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

          <div>
            <div className="flex items-baseline justify-between text-xs">
              <label htmlFor="slider-adm" className="font-medium text-[#1D1D1F]">
                Hemat acara &amp; seremonial
              </label>
              <span className="font-semibold text-[#1D1D1F] tabular-nums">
                -{formatPct(admShift)}
              </span>
            </div>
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

          <div>
            <div className="flex items-baseline justify-between text-xs">
              <label htmlFor="slider-ratio" className="font-medium text-[#1D1D1F]">
                Pembagian hasil hemat
              </label>
              <span className="text-[#6E6E73] tabular-nums">
                {beasiswaRatio}% beasiswa · {100 - beasiswaRatio}% lab
              </span>
            </div>
            <input
              id="slider-ratio"
              type="range"
              min={0}
              max={100}
              step={10}
              value={beasiswaRatio}
              onChange={(e) => setBeasiswaRatio(Number(e.target.value))}
              className="civic-slider mt-3 w-full"
            />
          </div>

          {/* Impact Summary */}
          <div className="grid grid-cols-2 gap-4 border-t border-black/[0.06] pt-5 tabular-nums">
            <div>
              <p className="text-[11px] text-[#86868B]">Hak mahasiswa baru</p>
              <p className="mt-0.5 text-xl font-semibold text-[#1D1D1F]">
                {formatPct(newDirectPct)}
              </p>
              <p className="text-xs text-[#248A3D]">
                {formatVariancePct(totalShiftedPct)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#86868B]">Tambahan per bulan</p>
              <p className="mt-0.5 text-xl font-semibold text-[#1D1D1F]">
                {formatVarianceIDR(addedMonthlyIDR)}
              </p>
              <p className="text-xs text-[#86868B]">
                {formatIDR(addedSemesterIDR)} / semester
              </p>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-[260px] w-full lg:col-span-7">
          {!isClient ? (
            <div className="flex h-full items-center justify-center text-xs text-[#86868B]">
              Memuat grafik...
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                barGap={4}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E5EA"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#6E6E73", fontSize: 11 }}
                  axisLine={{ stroke: "#E5E5EA" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#86868B", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${v}%`}
                />
                <Tooltip
                  content={<WhatIfTooltip monthlyTuition={monthlyTuition} />}
                />
                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                <Bar
                  dataKey="sebelum"
                  name="Saat ini"
                  fill="#D2D2D7"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={24}
                />
                <Bar
                  dataKey="sesudah"
                  name="Simulasi"
                  fill="#0071E3"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
