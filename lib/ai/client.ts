import OpenAI from "openai";

export const AI_MODEL = process.env.OPENAI_MODEL ?? "gpt-5.5";

export function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY.");
  }

  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}
