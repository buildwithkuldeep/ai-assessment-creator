import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    numQuestions: { type: Number, required: true },
    difficulty: { type: String, enum: ["easy", "medium", "hard"] },
    marks: { type: Number, required: true },
    instructions: String,
    fileUrl: String,
    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },
    result: { type: Object },
  },
  { timestamps: true }
);

export const Assignment = mongoose.model("Assignment", assignmentSchema);