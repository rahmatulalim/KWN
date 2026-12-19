"use client";

import React, {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import { DEFAULT_SEMESTER_TUITION } from "@/lib/formatters";
import type { DisplayMode } from "@/types/budget";

const TUITION_STORAGE_KEY = "transparedu_semester_tuition_v1";
const DEFAULT_STR = String(DEFAULT_SEMESTER_TUITION);
const tuitionListeners = new Set<() => void>();

function notifyTuitionListeners() {
  for (const listener of tuitionListeners) {
    listener();
  }
}

function subscribeTuition(listener: () => void) {
  tuitionListeners.add(listener);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === TUITION_STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    tuitionListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getTuitionSnapshot(): string {
  try {
    return window.localStorage.getItem(TUITION_STORAGE_KEY) ?? DEFAULT_STR;
  } catch {
    return DEFAULT_STR;
  }
}

function getTuitionServerSnapshot(): string {
  return DEFAULT_STR;
}

interface SimulationContextValue {
  semesterTuition: number;
  setSemesterTuition: (value: number) => void;
  selectedMonth: number;
  setSelectedMonth: (month: number) => void;
  displayMode: DisplayMode;
  setDisplayMode: (mode: DisplayMode) => void;
}

const SimulationContext = createContext<SimulationContextValue | undefined>(
  undefined
);

export function SimulationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const tuitionStr = useSyncExternalStore(
    subscribeTuition,
    getTuitionSnapshot,
    getTuitionServerSnapshot
  );

  const parsedTuition = Number(tuitionStr);
  const semesterTuition =
    Number.isFinite(parsedTuition) && parsedTuition >= 0
      ? parsedTuition
      : DEFAULT_SEMESTER_TUITION;

  const [selectedMonth, setSelectedMonthState] = useState<number>(1);
  const [displayMode, setDisplayMode] = useState<DisplayMode>("idr");

  const setSemesterTuition = (value: number) => {
    const safe =
      !Number.isFinite(value) || value < 0
        ? 0
        : Math.min(Math.round(value), 200_000_000);
    try {
      window.localStorage.setItem(TUITION_STORAGE_KEY, String(safe));
    } catch {
      // Abaikan jika storage diblokir browser
    }
    notifyTuitionListeners();
  };

  const setSelectedMonth = (month: number) => {
    if (month >= 1 && month <= 6) {
      setSelectedMonthState(month);
    }
  };

  return (
    <SimulationContext.Provider
      value={{
        semesterTuition,
        setSemesterTuition,
        selectedMonth,
        setSelectedMonth,
        displayMode,
        setDisplayMode,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const ctx = useContext(SimulationContext);
  if (!ctx) {
    throw new Error("useSimulation must be used within SimulationProvider");
  }
  return ctx;
}
