"use client";

import { useAssignmentStore } from "@/store/useAssignmentStore";
import { useState } from "react";

export default function AssignmentForm() {
  const {
    title,
    numQuestions,
    difficulty,
    marks,
    instructions,
    file,
    setField,
  } = useAssignmentStore();

  const [error, setError] = useState("");

  const validate = () => {
    if (!title) return "Title is required";
    if (numQuestions <= 0) return "Questions must be > 0";
    if (marks <= 0) return "Marks must be > 0";
    return "";
  };

  const handleSubmit = async () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    setError("");

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("numQuestions", String(numQuestions));
      formData.append("difficulty", difficulty);
      formData.append("marks", String(marks));
      formData.append("instructions", instructions);

      if (file) formData.append("file", file);

      const res = await fetch("http://localhost:5000/api/assignment/create", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("Response:", data);
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold mb-4 text-black">
          Create Assignment
        </h2>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <input
          className="w-full p-2 border border-gray-300 mb-3 rounded text-black bg-white"
          placeholder="Title"
          value={title}
          onChange={(e) => setField("title", e.target.value)}
        />

        <input
          type="number"
          className="w-full p-2 border border-gray-300 mb-3 rounded text-black bg-white"
          placeholder="Number of Questions"
          value={numQuestions}
          onChange={(e) => setField("numQuestions", Number(e.target.value))}
        />

        <select
          className="w-full p-2 border border-gray-300 mb-3 rounded text-black bg-white"
          value={difficulty}
          onChange={(e) => setField("difficulty", e.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>

        <input
          type="number"
          className="w-full p-2 border border-gray-300 mb-3 rounded text-black bg-white"
          placeholder="Marks"
          value={marks}
          onChange={(e) => setField("marks", Number(e.target.value))}
        />

        <textarea
          className="w-full p-2 border border-gray-300 mb-3 rounded text-black bg-white"
          placeholder="Instructions"
          value={instructions}
          onChange={(e) => setField("instructions", e.target.value)}
        />

        <input
          type="file"
          className="mb-3 text-black"
          accept=".pdf,.txt"
          onChange={(e) => setField("file", e.target.files?.[0] || null)}
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full"
        >
          Generate Paper
        </button>
      </div>
    </div>
  );
}