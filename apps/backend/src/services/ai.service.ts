import axios from "axios";

export const generateQuestions = async (input: any) => {
  try {
    const prompt = `
You are an exam paper generator.

Generate a structured JSON question paper.

Rules:
- Divide into sections (A, B)
- Each section must have questions
- Include difficulty: easy, medium, hard
- Include marks for each question
- DO NOT return anything except valid JSON

Format:
{
  "sections": [
    {
      "title": "Section A",
      "questions": [
        {
          "question": "string",
          "difficulty": "easy|medium|hard",
          "marks": number
        }
      ]
    }
  ]
}

Input:
${JSON.stringify(input)}
`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "mistralai/mistral-7b-instruct",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const raw = response.data.choices[0].message.content;

    // Extract JSON safely
    const jsonMatch = raw.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error("Invalid AI response");
    }

    return JSON.parse(jsonMatch[0]);

  } catch (error) {
    console.error("AI Error:", error);
    throw error;
  }
};