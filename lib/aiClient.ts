import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function generateExplanation(topic: string) {
  try {

    const prompt = `
You are an AI study assistant for students.

Explain the topic "${topic}" in simple, clear, and easy-to-understand language suitable for a school student.

Rules:
- Use simple words.
- Keep the explanation short (4–6 sentences).
- Focus only on the core concept.
- Give a small example if helpful.
- Do not use complex technical jargon.
`;

    const response = await ai.models.generateContent({
      model: "gemini-flash-latest",
      contents: prompt,
    });

    return response.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate explanation");
  }
}