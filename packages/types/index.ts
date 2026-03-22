export interface AssignmentInput {
  title: string;
  numQuestions: number;
  difficulty: "easy" | "medium" | "hard";
  marks: number;
  instructions: string;
}

export interface Question {
  question: string;
  difficulty: string;
  marks: number;
}

export interface Section {
  title: string;
  questions: Question[];
}

export interface GeneratedPaper {
  sections: Section[];
}