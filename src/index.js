import express from "express";
import cors from "cors";
import config from "./config/config.js";
import { connectDB } from "./config/database.js";
import errorHandler from "./middleware/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import conversationRoutes from "./routes/conversationRoutes.js";

const app = express();

// Middleware
app.use(
  cors({
    origin: config.cors.origin,
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
await connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/conversations", conversationRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "BotAI Backend API",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      ai: "/api/ai",
      conversations: "/api/conversations",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = config.server.port;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${config.server.nodeEnv}`);
  console.log(`🔌 Available AI Services:`);
  console.log(`   - Hugging Face`);
  console.log(`   - Together`);
  console.log(`   - Replicate`);
  console.log(`   - Gemini`);
  console.log(`   - Ollama (Local)`);
});

export default app;
