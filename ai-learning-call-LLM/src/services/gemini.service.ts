
import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env.js";

const ai = new GoogleGenAI({
  apiKey: env.geminiApiKey
});

export interface GeminiResult {
  answer: string;
  usage: {
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
  };
}

export async function generateAnswer(
  contents: string
): Promise<GeminiResult> {

  const response = await ai.models.generateContent({
    model: env.geminiModel,
    contents,
    config: {
      systemInstruction:
        "You are a helpful AI assistant. Give clear and accurate answers."
    }
  });

  return {
    answer: response.text ?? "",
    usage: {
      inputTokens:
        response.usageMetadata?.promptTokenCount ?? 0,

      outputTokens:
        response.usageMetadata?.candidatesTokenCount ?? 0,

      totalTokens:
        response.usageMetadata?.totalTokenCount ?? 0
    }
  };
}
