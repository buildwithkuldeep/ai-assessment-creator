import { create } from "zustand";

interface AssignmentState {
  title: string;
  numQuestions: number;
  difficulty: "easy" | "medium" | "hard";
  marks: number;
  instructions: string;
  file: File | null;

  setField: (field: string, value: any) => void;
  reset: () => void;
}

export const useAssignmentStore = create<AssignmentState>((set) => ({
  title: "",
  numQuestions: 5,
  difficulty: "medium",
  marks: 10,
  instructions: "",
  file: null,

  setField: (field, value) =>
    set((state) => ({
      ...state,
      [field]: value,
    })),

  reset: () =>
    set({
      title: "",
      numQuestions: 5,
      difficulty: "medium",
      marks: 10,
      instructions: "",
      file: null,
    }),
}));