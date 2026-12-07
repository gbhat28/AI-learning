
import { Request, Response, NextFunction } from "express";
import { generateAnswer } from "../services/gemini.service.js";

interface ChatRequestBody {
  contents?: unknown;
}

export async function chatController(
  req: Request<{}, {}, ChatRequestBody>,
  res: Response,
  next: NextFunction
): Promise<void> {

  try {
    const { contents } = req.body;

    // Validate request body
    if (
      typeof contents !== "string" ||
      contents.trim().length === 0
    ) {
      res.status(400).json({
        success: false,
        message: "contents must be a non-empty string"
      });
      return;
    }

    if (contents.length > 10000) {
      res.status(400).json({
        success: false,
        message: "contents cannot exceed 10000 characters"
      });
      return;
    }

    // Call Gemini service
    const result = await generateAnswer(contents);

    // Return response
    res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    next(error);
  }
}
