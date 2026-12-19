"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState, useSyncExternalStore } from "react";
import {
  Filter,
  MessageSquarePlus,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  CATEGORY_META,
  INITIAL_DEMO_NOTES,
  MONTHLY_BUDGET_DATA,
} from "@/data/mockBudget";
import { formatIsoDateID } from "@/lib/formatters";
import type { AccountabilityNote } from "@/types/budget";

const STORAGE_KEY = "transparedu_accountability_notes_v1";
const INITIAL_SERIALIZED = JSON.stringify(INITIAL_DEMO_NOTES);

const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeNotes(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getNotesSnapshot(): string {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === null ? INITIAL_SERIALIZED : raw;
  } catch {
    return INITIAL_SERIALIZED;
  }
}

function getNotesServerSnapshot(): string {
  return INITIAL_SERIALIZED;
}

function persistNotes(nextNotes: AccountabilityNote[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextNotes));
  } catch {
    // Abaikan jika storage diblokir browser
  }
  notifyListeners();
}

const QUICK_PROMPTS = [
  "Mohon rincian bukti biaya acara seremonial pada Bulan 4.",
  "Usul agar penghematan listrik gedung dialihkan ke keringanan UKT.",
  "Perlu jadwal pencairan dana UKM yang terbuka untuk mahasiswa.",
];

function FeedbackWorkspace() {
  const searchParams = useSearchParams();
  const initialMonthParam = Number(searchParams.get("month"));
  const initialCategoryParam = searchParams.get("category") ?? "";

  const validInitialMonth =
    Number.isInteger(initialMonthParam) &&
    initialMonthParam >= 1 &&
    initialMonthParam <= 6
      ? initialMonthParam
      : 4;
  const validInitialCategory = CATEGORY_META.some(
    (c) => c.id === initialCategoryParam
  )
    ? initialCategoryParam
    : CATEGORY_META[4].id;

  const serializedNotes = useSyncExternalStore(
    subscribeNotes,
    getNotesSnapshot,
    getNotesServerSnapshot
  );

  const notes: AccountabilityNote[] = useMemo(() => {
    try {
      const parsed = JSON.parse(serializedNotes);
      return Array.isArray(parsed) ? (parsed as AccountabilityNote[]) : [];
    } catch {
      return INITIAL_DEMO_NOTES;
    }
  }, [serializedNotes]);

  const [month, setMonth] = useState<number>(validInitialMonth);
  const [categoryId, setCategoryId] = useState<string>(validInitialCategory);
  const [authorAlias, setAuthorAlias] = useState<string>("");
  const [questionOrNote, setQuestionOrNote] = useState<string>("");
  const [formError, setFormError] = useState<string>("");

  const [filterMonth, setFilterMonth] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      if (filterMonth !== "all" && note.month !== Number(filterMonth)) {
        return false;
      }
      if (filterCategory !== "all" && note.categoryId !== filterCategory) {
        return false;
      }
      return true;
    });
  }, [filterCategory, filterMonth, notes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedNote = questionOrNote.trim();
    if (trimmedNote.length < 8) {
      setFormError("Tuliskan pertanyaan atau usulan minimal 8 karakter.");
      return;
    }

    const matchedCategory =
      CATEGORY_META.find((c) => c.id === categoryId) ?? CATEGORY_META[0];
    const now = new Date();
    const newNote: AccountabilityNote = {
      id: `note-${now.getTime()}`,
      month,
      categoryId: matchedCategory.id,
      categoryName: matchedCategory.name,
      authorAlias: authorAlias.trim() || "Mahasiswa Simulasi",
      questionOrNote: trimmedNote,
      createdAt: now.toISOString(),
    };

    persistNotes([newNote, ...notes]);
    setQuestionOrNote("");
    setFormError("");
  };

  const handleDeleteNote = (id: string) => {
    persistNotes(notes.filter((n) => n.id !== id));
  };

  const handleRestoreDemo = () => {
    persistNotes(INITIAL_DEMO_NOTES);
    setFilterMonth("all");
    setFilterCategory("all");
  };

  const handleClearAll = () => {
    persistNotes([]);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 pb-12 sm:px-6 sm:pt-10 lg:px-8">
      {/* Compact Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
          <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
          Langkah 4 • Suarakan
        </span>
        <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Tulis Pertanyaan &amp; Usulan Mahasiswa
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Catatan tersimpan otomatis di browser meski halaman di-refresh.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Form Column */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="text-lg font-bold text-slate-900">
            Kirim Catatan Baru
          </h2>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="note-month"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Bulan
                </label>
                <select
                  id="note-month"
                  value={month}
                  onChange={(e) => setMonth(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-200 focus:outline-none"
                >
                  {MONTHLY_BUDGET_DATA.map((m) => (
                    <option key={m.month} value={m.month}>
                      {m.label} ({m.phaseLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="note-category"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Pos Anggaran
                </label>
                <select
                  id="note-category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-200 focus:outline-none"
                >
                  {CATEGORY_META.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="note-alias"
                className="block text-xs font-semibold text-slate-700"
              >
                Nama / Alias (Opsional)
              </label>
              <input
                id="note-alias"
                type="text"
                value={authorAlias}
                onChange={(e) => setAuthorAlias(e.target.value)}
                placeholder="Mahasiswa Simulasi"
                maxLength={60}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="note-text"
                className="block text-xs font-semibold text-slate-700"
              >
                Pertanyaan atau Usulan
              </label>
              <textarea
                id="note-text"
                rows={3}
                value={questionOrNote}
                onChange={(e) => {
                  setQuestionOrNote(e.target.value);
                  if (formError) setFormError("");
                }}
                placeholder="Tulis pertanyaan atau usulanmu di sini..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
              {formError && (
                <p className="mt-1 text-xs font-semibold text-[#DC2626]">
                  {formError}
                </p>
              )}
            </div>

            {/* Quick demo chips */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                <Sparkles className="h-3.5 w-3.5 text-[#1D4ED8]" />
                <span>Isian Cepat Demo</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setQuestionOrNote(prompt);
                      setFormError("");
                    }}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-left text-[11px] font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-[#EFF6FF]"
                  >
                    + Contoh {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-800"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Simpan Catatan</span>
            </button>
          </form>
        </section>

        {/* Notes List Column */}
        <section className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Suara Mahasiswa ({filteredNotes.length})
              </h2>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleRestoreDemo}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Contoh</span>
                </button>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-[#DC2626] hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hapus Semua</span>
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                Saring:
              </span>
              <select
                aria-label="Saring berdasarkan bulan"
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value="all">Semua Bulan</option>
                {MONTHLY_BUDGET_DATA.map((m) => (
                  <option key={m.month} value={String(m.month)}>
                    {m.label}
                  </option>
                ))}
              </select>

              <select
                aria-label="Saring berdasarkan kategori"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value="all">Semua Pos</option>
                {CATEGORY_META.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredNotes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="text-sm font-semibold text-slate-700">
                Belum ada catatan di filter ini.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotes.map((note) => {
                const meta = CATEGORY_META.find(
                  (c) => c.id === note.categoryId
                );
                return (
                  <article
                    key={note.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8]">
                          Bulan {note.month}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-800">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: meta?.color ?? "#64748B",
                            }}
                          />
                          {note.categoryName}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteNote(note.id)}
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-[#DC2626]"
                        aria-label="Hapus catatan"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-800">
                      {note.questionOrNote}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-xs text-slate-500">
                      <span>{note.authorAlias}</span>
                      <span>{formatIsoDateID(note.createdAt)}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function FeedbackPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-slate-500 sm:px-6 lg:px-8">
          Memuat ruang suara mahasiswa...
        </div>
      }
    >
      <FeedbackWorkspace />
    </Suspense>
  );
}
