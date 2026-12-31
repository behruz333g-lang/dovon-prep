"use client";

import { create } from "zustand";
import type { OptionKey } from "@/lib/questions";

export type HighlightColor = "yellow" | "blue" | "pink";

export type PassageHighlight = {
  id: string;
  start: number;
  end: number;
  color: HighlightColor;
  text: string;
  note: string;
};

export interface PersistedModuleProgress {
  /** Option letter, or the typed number for a grid-in. */
  answers: Record<string, string>;
  eliminated: Record<string, OptionKey[]>;
  flagged: string[];
  notes: Record<string, string>;
  highlights: Record<string, PassageHighlight[]>;
  currentIndex: number;
  onBreak?: boolean;
  breakDeadline?: string;
}

interface ExamStoreState extends PersistedModuleProgress {
  timerHidden: boolean;
  highlighterEnabled: boolean;
  abcMode: boolean;
  activeHighlightColor: HighlightColor;
  hydrate: (data: Partial<PersistedModuleProgress>) => void;
  setAnswer: (questionId: string, answer: string) => void;
  toggleEliminated: (questionId: string, option: OptionKey) => void;
  toggleFlagged: (questionId: string) => void;
  setNote: (questionId: string, note: string) => void;
  addHighlight: (questionId: string, highlight: PassageHighlight) => void;
  removeHighlight: (questionId: string, highlightId: string) => void;
  setCurrentIndex: (index: number) => void;
  toggleTimerHidden: () => void;
  setTimerHidden: (hidden: boolean) => void;
  toggleHighlighterEnabled: () => void;
  toggleAbcMode: () => void;
  setActiveHighlightColor: (color: HighlightColor) => void;
  reset: () => void;
}

const initialProgress: PersistedModuleProgress = {
  answers: {},
  eliminated: {},
  flagged: [],
  notes: {},
  highlights: {},
  currentIndex: 0,
};

export const useExamStore = create<ExamStoreState>((set) => ({
  ...initialProgress,
  timerHidden: false,
  highlighterEnabled: true,
  abcMode: false,
  activeHighlightColor: "yellow",
  hydrate: (data) =>
    set({
      answers: data.answers ?? {},
      eliminated: data.eliminated ?? {},
      flagged: data.flagged ?? [],
      notes: data.notes ?? {},
      highlights: data.highlights ?? {},
      currentIndex: typeof data.currentIndex === "number" ? data.currentIndex : 0,
      onBreak: data.onBreak,
      breakDeadline: data.breakDeadline,
    }),
  setAnswer: (questionId, answer) =>
    set((s) => ({
      answers: { ...s.answers, [questionId]: answer },
    })),
  toggleEliminated: (questionId, option) =>
    set((s) => {
      const prev = s.eliminated[questionId] ?? [];
      const next = prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option];
      return {
        eliminated: { ...s.eliminated, [questionId]: next },
      };
    }),
  toggleFlagged: (questionId) =>
    set((s) => ({
      flagged: s.flagged.includes(questionId)
        ? s.flagged.filter((id) => id !== questionId)
        : [...s.flagged, questionId],
    })),
  setNote: (questionId, note) =>
    set((s) => ({
      notes: { ...s.notes, [questionId]: note },
    })),
  addHighlight: (questionId, highlight) =>
    set((s) => ({
      highlights: {
        ...s.highlights,
        [questionId]: [...(s.highlights[questionId] ?? []), highlight],
      },
    })),
  removeHighlight: (questionId, highlightId) =>
    set((s) => ({
      highlights: {
        ...s.highlights,
        [questionId]: (s.highlights[questionId] ?? []).filter((h) => h.id !== highlightId),
      },
    })),
  setCurrentIndex: (index) => set({ currentIndex: index }),
  toggleTimerHidden: () => set((s) => ({ timerHidden: !s.timerHidden })),
  setTimerHidden: (hidden) => set({ timerHidden: hidden }),
  toggleHighlighterEnabled: () => set((s) => ({ highlighterEnabled: !s.highlighterEnabled })),
  toggleAbcMode: () => set((s) => ({ abcMode: !s.abcMode })),
  setActiveHighlightColor: (color) => set({ activeHighlightColor: color }),
  reset: () => set({ ...initialProgress, abcMode: false, timerHidden: false }),
}));
