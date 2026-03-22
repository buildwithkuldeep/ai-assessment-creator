import { Request, Response } from "express";
import { Assignment } from "../models/assignment.model";
import { assignmentQueue } from "../queues/assignment.queue";

interface CreateAssignmentBody {
  title: string;
  numQuestions: string;
  difficulty: "easy" | "medium" | "hard";
  marks: string;
  instructions: string;
}

export const createAssignment = async (
  req: Request<{}, {}, CreateAssignmentBody>,
  res: Response
) => {
  try {
    const { title, numQuestions, difficulty, marks, instructions } = req.body;

    const file = (req as Request & { file?: Express.Multer.File }).file;

    const parsedNumQuestions = Number(numQuestions);
    const parsedMarks = Number(marks);

    const newAssignment = await Assignment.create({
      title,
      numQuestions: parsedNumQuestions,
      difficulty,
      marks: parsedMarks,
      instructions,
      status: "pending",
      fileUrl: file ? file.path : null,
    });

    // 🔥 ADD TO QUEUE
    await assignmentQueue.add("generate-paper", {
      assignmentId: newAssignment._id,
      input: {
        title,
        numQuestions: parsedNumQuestions,
        difficulty,
        marks: parsedMarks,
        instructions,
      },
    });

    res.status(201).json({
      message: "Assignment queued for processing",
      assignmentId: newAssignment._id,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Queue error" });
  }
};