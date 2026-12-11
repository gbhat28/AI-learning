
import { Request, Response } from "express";
import { ZodError } from "zod";
import { summarizeText } from "../services/summarize.service.js";

const MAX_TEXT_LENGTH = 50_000;

export async function summarizeController(
  req: Request,
  res: Response
): Promise<void> {

  try {
    const { text } = req.body;

    // Validate input
    if (typeof text !== "string" || !text.trim()) {
      res.status(400).json({
        success: false,
        message: "Please provide non-empty text.",
      });
      return;
    }

    // Prevent excessively large requests
    if (text.length > MAX_TEXT_LENGTH) {
      res.status(413).json({
        success: false,
        message: `Text cannot exceed ${MAX_TEXT_LENGTH} characters.`,
      });
      return;
    }

    // Call AI service
    const result = await summarizeText(text);

    res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("Summarization error:", error);

    if (error instanceof SyntaxError || error instanceof ZodError) {
      res.status(502).json({
        success: false,
        message: "Gemini returned invalid JSON.",
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: "Unable to summarize text.",
    });
  }
}
