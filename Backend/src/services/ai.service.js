import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function invokeAi() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Hi Gemini, explain the actual meaning of AI.",
  });

  console.log(response.text);
}
