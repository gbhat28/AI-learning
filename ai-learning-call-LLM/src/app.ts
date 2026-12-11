
import express, {
    ErrorRequestHandler
  } from "express";
  
  import chatRoutes from "./routes/chat.routes.js";
  import summarizeRoutes from "./routes/summarize.routes.js"
  
  const app = express();
  
  // Parse incoming JSON requests
  app.use(express.json({ limit: "1mb" }));
  
  // Health check
  app.get("/health", (req, res) => {
    res.status(200).json({
      success: true,
      message: "Node.js Gemini server is running"
    });
  });
  
  // Chat API
  app.use("/api/chat", chatRoutes);
  app.use("/api/summarize", summarizeRoutes);
  
  // Centralized error handler
  const errorHandler: ErrorRequestHandler = (
    error,
    req,
    res,
    next
  ) => {
    console.error("Request failed:", error);
  
    const status =
      error?.status === 503 ? 503 :
      error?.status === 429 ? 429 :
      502;
  
    res.status(status).json({
      success: false,
      message:
        status === 503
          ? "Gemini service is temporarily unavailable"
          : status === 429
          ? "Gemini API rate limit or quota exceeded"
          : "Failed to generate AI response"
    });
  };
  
  app.use(errorHandler);
  
  export default app;
  