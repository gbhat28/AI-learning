
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing in .env");
}

if (!model) {
  throw new Error("GEMINI_MODEL is missing in .env");
}

export const env = {
  geminiApiKey: apiKey,
  geminiModel: model,
  port: Number(process.env.PORT) || 3000
};
