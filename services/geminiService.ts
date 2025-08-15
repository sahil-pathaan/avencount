
import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-2.5-flash';

export interface SmartQueryResponse {
  answer: string;
  steps: string;
}

export const solveWithGemini = async (query: string): Promise<SmartQueryResponse> => {
  try {
    const systemInstruction = `You are a powerful calculator. Given a user's query in natural language, solve it and provide a step-by-step explanation. 
    Respond ONLY with a JSON object in the following format: {"answer": "your_final_answer", "steps": "your_step_by_step_explanation_as_a_string"}.
    Do not add any other text, markdown formatting, or explanation outside of this JSON structure.
    For example, if the query is "2+2", your response should be '{"answer": "4", "steps": "Start with 2. Add 2. The result is 4."}'.`;

    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: { type: Type.STRING },
            steps: { type: Type.STRING },
          },
          required: ["answer", "steps"],
        },
      },
    });

    const text = response.text.trim();
    return JSON.parse(text) as SmartQueryResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return { answer: "Error", steps: `Failed to process the query. Please check your API key and network connection. Details: ${error.message}`};
    }
    return { answer: "Error", steps: "An unknown error occurred while processing the query." };
  }
};
