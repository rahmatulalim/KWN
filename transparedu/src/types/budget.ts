export type TransparencyStatus =
  | "Terverifikasi"
  | "Menunggu Laporan"
  | "Perlu Klarifikasi";

export interface SubItem {
  id: string;
  name: string;
  plannedShareOfCategory: number; // Nilai 0.0 - 1.0 (total dalam 1 kategori = 1.0)
  actualShareOfCategory: number; // Nilai 0.0 - 1.0 (total dalam 1 kategori = 1.0)
  note: string;
}

export interface BudgetCategory {
  id: string;
  name: string;
  description: string;
  color: string;
  isStudentDirectRight: boolean; // True jika langsung menyentuh hak & keadilan mahasiswa
  plannedPct: number; // Persentase rencana dari anggaran bulan terkait
  actualPct: number; // Persentase realisasi dari anggaran bulan terkait
  status: TransparencyStatus;
  impactText: string; // Deskripsi dampak personal bagi mahasiswa
  subItems: SubItem[];
}

export interface MonthlyBudgetSnapshot {
  month: number; // 1 sampai 6
  label: string; // Contoh: "Bulan 1"
  phaseLabel: string; // Contoh: "Awal Semester"
  headlineEvent: string; // Sorotan dinamika bulan tersebut
  summaryNote: string; // Ringkasan narasi bulanan
  categories: BudgetCategory[];
}

export interface AccountabilityNote {
  id: string;
  month: number;
  categoryId: string;
  categoryName: string;
  authorAlias: string; // Misal: "Mahasiswa Simulasi" atau nama samaran
  questionOrNote: string;
  createdAt: string;
}

export type DisplayMode = "idr" | "pct";
