"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState, useSyncExternalStore } from "react";
import { Trash2 } from "lucide-react";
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
    // Ignore storage errors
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = questionOrNote.trim();
    if (!trimmed) {
      setFormError("Tulis pertanyaan atau usulan terlebih dahulu.");
      return;
    }

    const catMeta =
      CATEGORY_META.find((c) => c.id === categoryId) ?? CATEGORY_META[0];
    const newNote: AccountabilityNote = {
      id: `note-${Date.now()}`,
      month,
      categoryId: catMeta.id,
      categoryName: catMeta.name,
      authorAlias: authorAlias.trim() || "Mahasiswa Simulasi",
      questionOrNote: trimmed,
      createdAt: new Date().toISOString().slice(0, 10),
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
    <div className="mx-auto w-full max-w-[1440px] space-y-8 px-5 pt-8 pb-16 sm:px-8 sm:pt-10 lg:px-12">
      {/* Header */}
      <section>
        <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
          Pertanyaan &amp; usulan mahasiswa
        </h1>
        <p className="mt-1 text-sm text-[#6E6E73]">
          Catatan tersimpan secara lokal di browser.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Form Column */}
        <section className="rounded-2xl border border-black/[0.06] bg-white p-6 lg:col-span-5">
          <h2 className="text-[15px] font-semibold text-[#1D1D1F]">
            Catatan baru
          </h2>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="note-month"
                  className="block text-xs font-medium text-[#6E6E73]"
                >
                  Bulan
                </label>
                <select
                  id="note-month"
                  value={month}
                  onChange={(e) => setMonth(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
                >
                  {MONTHLY_BUDGET_DATA.map((m) => (
                    <option key={m.month} value={m.month}>
                      {m.label} · {m.phaseLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="note-category"
                  className="block text-xs font-medium text-[#6E6E73]"
                >
                  Pos anggaran
                </label>
                <select
                  id="note-category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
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
                className="block text-xs font-medium text-[#6E6E73]"
              >
                Nama atau alias (opsional)
              </label>
              <input
                id="note-alias"
                type="text"
                value={authorAlias}
                onChange={(e) => setAuthorAlias(e.target.value)}
                placeholder="Mahasiswa Simulasi"
                maxLength={60}
                className="mt-1.5 w-full rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73] focus:border-[#0071E3] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="note-text"
                className="block text-xs font-medium text-[#6E6E73]"
              >
                Pertanyaan atau usulan
              </label>
              <textarea
                id="note-text"
                rows={4}
                value={questionOrNote}
                onChange={(e) => {
                  setQuestionOrNote(e.target.value);
                  if (formError) setFormError("");
                }}
                placeholder="Tulis pertanyaan atau usulanmu di sini..."
                className="mt-1.5 w-full rounded-lg border border-[#D2D2D7] bg-white px-3 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73] focus:border-[#0071E3] focus:outline-none"
              />
              {formError && (
                <p className="mt-1 text-xs text-[#D70015]">{formError}</p>
              )}
            </div>

            {/* Quiet template links */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6E6E73]">
              <span>Contoh:</span>
              {QUICK_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setQuestionOrNote(prompt);
                    setFormError("");
                  }}
                  className="text-[#0071E3] hover:underline"
                >
                  Template {idx + 1}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#0071E3] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0077ED]"
            >
              Simpan catatan
            </button>
          </form>
        </section>

        {/* Notes Feed Column */}
        <section className="rounded-2xl border border-black/[0.06] bg-white lg:col-span-7">
          <div className="flex flex-col gap-3 border-b border-black/[0.06] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[15px] font-semibold text-[#1D1D1F]">
              Daftar catatan{" "}
              <span className="font-normal text-[#6E6E73] tabular-nums">
                ({filteredNotes.length})
              </span>
            </h2>

            <div className="flex items-center gap-4 text-xs">
              <button
                type="button"
                onClick={handleRestoreDemo}
                className="font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                Reset contoh
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="font-medium text-[#D70015] hover:opacity-80"
              >
                Hapus semua
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-b border-black/[0.06] px-6 py-3">
            <select
              aria-label="Saring berdasarkan bulan"
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="rounded-md border border-[#D2D2D7] bg-white px-2.5 py-1 text-xs text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
            >
              <option value="all">Semua bulan</option>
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
              className="rounded-md border border-[#D2D2D7] bg-white px-2.5 py-1 text-xs text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
            >
              <option value="all">Semua pos</option>
              {CATEGORY_META.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {filteredNotes.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[#6E6E73]">
              Belum ada catatan pada filter ini.
            </div>
          ) : (
            <div className="divide-y divide-black/[0.06]">
              {filteredNotes.map((note) => {
                const meta = CATEGORY_META.find(
                  (c) => c.id === note.categoryId
                );
                return (
                  <article key={note.id} className="px-6 py-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6E6E73]">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: meta?.color ?? "#86868B" }}
                        />
                        <span className="font-medium text-[#1D1D1F]">
                          {note.categoryName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Bulan {note.month}</span>
                        <span aria-hidden="true">·</span>
                        <span>{note.authorAlias}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {formatIsoDateID(note.createdAt)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteNote(note.id)}
                        className="shrink-0 rounded-md p-1 text-[#6E6E73] transition-colors hover:bg-black/[0.04] hover:text-[#D70015]"
                        aria-label="Hapus catatan"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#1D1D1F]">
                      {note.questionOrNote}
                    </p>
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
        <div className="w-full px-4 py-10 text-sm text-[#6E6E73] sm:px-6 lg:px-10">
          Memuat ruang suara mahasiswa...
        </div>
      }
    >
      <FeedbackWorkspace />
    </Suspense>
  );
}
