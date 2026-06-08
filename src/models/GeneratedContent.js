import mongoose from "mongoose";

const generatedContentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    contentType: {
      type: String,
      enum: ["text", "image"],
      required: true,
    },
    aiModel: {
      type: String,
      enum: ["huggingface", "together", "replicate", "gemini", "ollama"],
      required: true,
    },
    prompt: {
      type: String,
      required: true,
    },
    result: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    metadata: {
      processingTime: Number,
      tokensUsed: Number,
      parameters: mongoose.Schema.Types.Mixed,
    },
    isBookmarked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export const GeneratedContent = mongoose.model(
  "GeneratedContent",
  generatedContentSchema,
);
