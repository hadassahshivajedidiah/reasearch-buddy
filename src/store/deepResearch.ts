import { Question } from "@/types/research";
import { create } from "zustand";

interface DeepResearchState {
  topic: string;
  questions: Question[];
  count: number;
}

interface DeepResearchActions {
  setTopic: (topic: string) => void;
  setQuestions: (questions: Question[]) => void;
  setCount: (count: number) => void;
}

const initialState: DeepResearchState = {
  topic: "",
  questions: [],
  count: 5,
};

export const useDeepResearchStore = create<
  DeepResearchState & DeepResearchActions
>()((set) => ({
  ...initialState,
  setTopic: (topic: string) => set({ topic }),
  setQuestions: (questions: Question[]) => set({ questions }),
  setCount: (count: number) => set({ count }),
}));
