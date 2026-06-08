import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      default: "New Conversation",
    },
    messages: [
      {
        role: {
          type: String,
          enum: ["user", "assistant"],
          required: true,
        },
        content: {
          type: String,
          required: true,
        },
        model: {
          type: String,
          enum: ["huggingface", "together", "replicate", "gemini", "ollama"],
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    aiModel: {
      type: String,
      enum: ["huggingface", "together", "replicate", "gemini", "ollama"],
      default: "huggingface",
    },
    topic: {
      type: String,
      enum: ["text", "image"],
      default: "text",
    },
  },
  {
    timestamps: true,
  },
);

export const Conversation = mongoose.model("Conversation", conversationSchema);
