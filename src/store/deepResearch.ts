import { Question } from "@/types/research";
import { create } from "zustand";

interface DeepResearchState {
  topic: string;
  questions: Question[];
  count: number;
  currentQuestionIndex: number;
  answers: Record<number, string>;
}

interface DeepResearchActions {
  setTopic: (topic: string) => void;
  setQuestions: (questions: Question[]) => void;
  setCount: (count: number) => void;
  setAnswer: (index: number, answer: string) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  resetResearch: () => void;
}

const initialState: DeepResearchState = {
  topic: "",
  questions: [],
  count: 5,
  currentQuestionIndex: 0,
  answers: {},
};

export const useDeepResearchStore = create<
  DeepResearchState & DeepResearchActions
>()((set) => ({
  ...initialState,
  setTopic: (topic: string) => set({ topic }),
  setQuestions: (questions: Question[]) =>
    set({ questions, currentQuestionIndex: 0, answers: {} }),
  setCount: (count: number) => set({ count }),
  setAnswer: (index: number, answer: string) =>
    set((state) => ({ answers: { ...state.answers, [index]: answer } })),
  nextQuestion: () =>
    set((state) => ({
      currentQuestionIndex: Math.min(
        state.currentQuestionIndex + 1,
        state.questions.length - 1
      ),
    })),
  prevQuestion: () =>
    set((state) => ({
      currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
    })),
  resetResearch: () => set(initialState),
}));
