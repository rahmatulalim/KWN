import type {
  BudgetCategory,
  MonthlyBudgetSnapshot,
  SubItem,
  TransparencyStatus,
} from "@/types/budget";

export const DEFAULT_SEMESTER_TUITION = 10_000_000;
export const TUITION_PRESETS = [8_000_000, 10_000_000, 15_000_000] as const;

const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 1,
});

/** Format nominal angka ke mata uang Rupiah (IDR) tanpa desimal. */
export function formatIDR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return idrFormatter.format(safe);
}

/** Format nominal Rupiah ringkas untuk sumbu grafik (mis. Rp1,67 jt). */
export function formatCompactIDR(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const abs = Math.abs(safe);
  const sign = safe < 0 ? "-" : "";
  if (abs >= 1_000_000) {
    return `${sign}Rp${(abs / 1_000_000).toFixed(2).replace(".", ",")} jt`;
  }
  if (abs >= 1_000) {
    return `${sign}Rp${Math.round(abs / 1_000)} rb`;
  }
  return `${sign}Rp${Math.round(abs)}`;
}

/** Format persentase dengan 1 angka di belakang koma (gaya Indonesia). */
export function formatPct(value: number, decimals = 1): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `${safe.toFixed(decimals).replace(".", ",")}%`;
}

/** Format selisih persentase dengan tanda +/- eksplisit (poin persentase). */
export function formatVariancePct(variancePct: number, decimals = 1): string {
  const safe = Number.isFinite(variancePct) ? variancePct : 0;
  const rounded = Number(safe.toFixed(decimals));
  if (rounded === 0) return `0${decimals > 0 ? ",0" : ""}%`;
  const prefix = rounded > 0 ? "+" : "-";
  return `${prefix}${Math.abs(rounded).toFixed(decimals).replace(".", ",")}%`;
}

/** Format selisih nominal Rupiah dengan tanda +/- eksplisit. */
export function formatVarianceIDR(varianceRupiah: number): string {
  const safe = Number.isFinite(varianceRupiah) ? Math.round(varianceRupiah) : 0;
  if (safe === 0) return formatIDR(0);
  const prefix = safe > 0 ? "+" : "-";
  return `${prefix}${formatIDR(Math.abs(safe))}`;
}

/** Rumus 1: Biaya Kuliah Bulanan Simulasi = BiayaSemester / 6 */
export function calculateMonthlyTuition(semesterTuition: number): number {
  const safe =
    Number.isFinite(semesterTuition) && semesterTuition > 0
      ? semesterTuition
      : 0;
  return safe / 6;
}

/** Rumus 2: Nominal Rencana & Realisasi Kategori (Rupiah) */
export function calculateCategoryPlannedAmount(
  monthlyTuition: number,
  plannedPct: number
): number {
  return monthlyTuition * (plannedPct / 100);
}

export function calculateCategoryActualAmount(
  monthlyTuition: number,
  actualPct: number
): number {
  return monthlyTuition * (actualPct / 100);
}

/** Rumus 3: Selisih / Variance Kategori (Poin Persentase & Rupiah) */
export function calculateCategoryVariance(
  monthlyTuition: number,
  plannedPct: number,
  actualPct: number
) {
  const plannedAmount = calculateCategoryPlannedAmount(
    monthlyTuition,
    plannedPct
  );
  const actualAmount = calculateCategoryActualAmount(
    monthlyTuition,
    actualPct
  );
  const variancePct = Number((actualPct - plannedPct).toFixed(2));
  const varianceRupiah = actualAmount - plannedAmount;

  return {
    plannedAmount,
    actualAmount,
    variancePct,
    varianceRupiah,
  };
}

/** Rumus 4: Nominal Sub-Pos (Drill-Down) */
export function calculateSubItemAmounts(
  plannedCategoryAmount: number,
  actualCategoryAmount: number,
  subItem: SubItem
) {
  const plannedAmount = plannedCategoryAmount * subItem.plannedShareOfCategory;
  const actualAmount = actualCategoryAmount * subItem.actualShareOfCategory;
  const varianceRupiah = actualAmount - plannedAmount;
  const shareDiffPct = Number(
    (
      (subItem.actualShareOfCategory - subItem.plannedShareOfCategory) *
      100
    ).toFixed(1)
  );

  return {
    plannedAmount,
    actualAmount,
    varianceRupiah,
    shareDiffPct,
  };
}

/** Rumus 5: Porsi Hak & Keadilan Mahasiswa */
export function calculateStudentDirectRightShare(
  categories: BudgetCategory[]
) {
  const plannedPct = categories
    .filter((c) => c.isStudentDirectRight)
    .reduce((sum, c) => sum + c.plannedPct, 0);
  const actualPct = categories
    .filter((c) => c.isStudentDirectRight)
    .reduce((sum, c) => sum + c.actualPct, 0);
  const variancePct = Number((actualPct - plannedPct).toFixed(2));

  return {
    plannedPct: Number(plannedPct.toFixed(1)),
    actualPct: Number(actualPct.toFixed(1)),
    variancePct,
  };
}

/** Total pergeseran antarpos dalam satu bulan (setengah dari jumlah |actual - planned|). */
export function calculateMonthlyReallocation(
  categories: BudgetCategory[],
  monthlyTuition: number
) {
  const totalAbsPct = categories.reduce(
    (sum, c) => sum + Math.abs(c.actualPct - c.plannedPct),
    0
  );
  const shiftedPct = Number((totalAbsPct / 2).toFixed(1));
  const shiftedRupiah = monthlyTuition * (shiftedPct / 100);

  const largestOver = categories.reduce<BudgetCategory | null>((best, curr) => {
    const currDiff = curr.actualPct - curr.plannedPct;
    if (!best) return currDiff > 0 ? curr : null;
    const bestDiff = best.actualPct - best.plannedPct;
    return currDiff > bestDiff ? curr : best;
  }, null);

  return {
    shiftedPct,
    shiftedRupiah,
    largestOver,
  };
}

/** Ringkasan status keterbukaan bulan terpilih. */
export function summarizeMonthAccountability(snapshot: MonthlyBudgetSnapshot): {
  overallStatus: TransparencyStatus;
  verifiedCount: number;
  pendingCount: number;
  clarificationCount: number;
} {
  let verifiedCount = 0;
  let pendingCount = 0;
  let clarificationCount = 0;

  for (const cat of snapshot.categories) {
    if (cat.status === "Terverifikasi") verifiedCount += 1;
    else if (cat.status === "Menunggu Laporan") pendingCount += 1;
    else clarificationCount += 1;
  }

  let overallStatus: TransparencyStatus = "Terverifikasi";
  if (clarificationCount > 0) overallStatus = "Perlu Klarifikasi";
  else if (pendingCount > 0) overallStatus = "Menunggu Laporan";

  return {
    overallStatus,
    verifiedCount,
    pendingCount,
    clarificationCount,
  };
}

export function formatIsoDateID(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatNumberID(value: number): string {
  return numberFormatter.format(value);
}
