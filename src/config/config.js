import dotenv from "dotenv";

dotenv.config();

export default {
  mongodb: {
    uri: process.env.MONGODB_URI || "mongodb://localhost:27017/botai",
  },
  jwt: {
    secret: process.env.JWT_SECRET || "your-secret-key",
    expire: process.env.JWT_EXPIRE || "7d",
  },
  server: {
    port: process.env.PORT || 5000,
    nodeEnv: process.env.NODE_ENV || "development",
  },
  aiServices: {
    huggingFace: {
      apiKey: process.env.HUGGING_FACE_API_KEY,
      baseUrl: "https://api-inference.huggingface.co",
    },
    together: {
      apiKey: process.env.TOGETHER_API_KEY,
      baseUrl: "https://api.together.xyz",
    },
    replicate: {
      apiToken: process.env.REPLICATE_API_TOKEN,
      baseUrl: "https://api.replicate.com",
    },
    gemini: {
      apiKey: process.env.GOOGLE_API_KEY,
      baseUrl: "https://generativelanguage.googleapis.com",
    },
    ollama: {
      baseUrl: process.env.OLLAMA_BASE_URL || "http://localhost:11434",
    },
  },
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  },
};
