export interface CreateAssignmentBody {
  title: string;
  numQuestions: string; // comes as string from FormData
  difficulty: "easy" | "medium" | "hard";
  marks: string;
  instructions: string;
}