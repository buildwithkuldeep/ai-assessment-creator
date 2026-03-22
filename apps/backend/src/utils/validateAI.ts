export const validateAIResponse = (data: any) => {
  if (!data.sections || !Array.isArray(data.sections)) {
    throw new Error("Invalid format: sections missing");
  }

  data.sections.forEach((section: any) => {
    if (!section.title || !Array.isArray(section.questions)) {
      throw new Error("Invalid section format");
    }

    section.questions.forEach((q: any) => {
      if (!q.question || !q.difficulty || !q.marks) {
        throw new Error("Invalid question format");
      }
    });
  });

  return true;
};