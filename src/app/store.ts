/** Persistent reader state: exercise progress and settings (localStorage). */
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type StepStatus = "correct" | "revealed";
export interface StepState {
  status: StepStatus;
  /** What the reader typed or chose (kept so the page restores as left). */
  value?: string;
}
export type ThemeSetting = "system" | "light" | "dark";

interface BookState {
  steps: Record<string, StepState>;
  /** When true, derivations open already filled in (read-only mode). */
  autoFill: boolean;
  theme: ThemeSetting;
  setStep: (exerciseId: string, index: number, state: StepState) => void;
  resetExercise: (exerciseId: string) => void;
  resetAll: () => void;
  setAutoFill: (v: boolean) => void;
  setTheme: (t: ThemeSetting) => void;
}

export const stepKey = (exerciseId: string, index: number) => `${exerciseId}#${index}`;

export const useBook = create<BookState>()(
  persist(
    (set) => ({
      steps: {},
      autoFill: false,
      theme: "system",
      setStep: (id, i, s) => set((st) => ({ steps: { ...st.steps, [stepKey(id, i)]: s } })),
      resetExercise: (id) =>
        set((st) => ({
          steps: Object.fromEntries(Object.entries(st.steps).filter(([k]) => !k.startsWith(`${id}#`))),
        })),
      resetAll: () => set({ steps: {} }),
      setAutoFill: (autoFill) => set({ autoFill }),
      setTheme: (theme) => set({ theme }),
    }),
    { name: "qft-primer", version: 1 },
  ),
);
