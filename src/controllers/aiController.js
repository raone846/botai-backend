import { Conversation } from "../models/Conversation.js";
import { GeneratedContent } from "../models/GeneratedContent.js";
import { User } from "../models/User.js";
import huggingFaceService from "../services/huggingFaceService.js";
import togetherService from "../services/togetherService.js";
import replicateService from "../services/replicateService.js";
import geminiService from "../services/geminiService.js";
import ollamaService from "../services/ollamaService.js";

const aiServices = {
  huggingface: huggingFaceService,
  together: togetherService,
  replicate: replicateService,
  gemini: geminiService,
  ollama: ollamaService,
};

const normalizeAiText = (data, model) => {
  if (typeof data === "string") return data;
  if (data == null) return "";

  if (model === "ollama") {
    if (typeof data.response === "string") return data.response;
    if (typeof data.model === "string" && typeof data.response === "string")
      return data.response;
  }

  if (model === "gemini") {
    if (typeof data.text === "string") return data.text;
    if (Array.isArray(data.candidates) && data.candidates[0]?.content?.text) {
      return data.candidates[0].content.text;
    }
    if (
      Array.isArray(data.responses) &&
      typeof data.responses[0] === "string"
    ) {
      return data.responses[0];
    }
  }

  if (model === "together") {
    if (typeof data.output === "string") return data.output;
    if (Array.isArray(data.output) && typeof data.output[0] === "string") {
      return data.output[0];
    }
  }

  if (model === "huggingface") {
    if (typeof data === "object" && data.hasOwnProperty("generated_text")) {
      return data.generated_text;
    }
    if (Array.isArray(data) && typeof data[0] === "string") {
      return data[0];
    }
  }

  if (model === "replicate") {
    if (typeof data.output === "string") return data.output;
    if (Array.isArray(data.output) && typeof data.output[0] === "string") {
      return data.output[0];
    }
  }

  if (typeof data === "object") {
    try {
      return JSON.stringify(data);
    } catch {
      return "";
    }
  }

  return String(data);
};

export const generateText = async (req, res, next) => {
  try {
    const { prompt, model = "huggingface", conversationId } = req.body;
    // Optional provider-specific model name (e.g. 'minimax-m3:cloud' for Ollama)
    const providerModel = req.body.modelName;
    const userId = req.user?.userId;

    if (!prompt) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    if (!aiServices[model]) {
      return res.status(400).json({ message: `Model ${model} not supported` });
    }

    // Call the AI service
    const startTime = Date.now();
    const result = await aiServices[model].generateText(prompt, providerModel);
    const processingTime = Date.now() - startTime;
    const resultText = normalizeAiText(result.data, model);

    let content = null;

    if (userId) {
      const contentData = {
        userId,
        contentType: "text",
        aiModel: model,
        prompt,
        result: resultText,
        metadata: {
          processingTime,
          tokensUsed: 0,
          parameters: { model },
        },
      };

      content = new GeneratedContent(contentData);
      await content.save();

      // Update user API usage if logged in
      await User.findByIdAndUpdate(userId, {
        $inc: { [`apiUsage.${model}`]: 1 },
      });
    }

    // If conversationId provided, add to conversation
    if (conversationId) {
      await Conversation.findByIdAndUpdate(conversationId, {
        $push: {
          messages: {
            role: "user",
            content: prompt,
            model,
          },
        },
      });
    }

    res.json({
      success: true,
      contentId: content?._id || null,
      result: resultText,
      processingTime,
      model,
    });
  } catch (error) {
    console.error("Text generation error:", error);
    next(error);
  }
};

export const generateImage = async (req, res, next) => {
  try {
    const { prompt, model = "replicate" } = req.body;
    const userId = req.user.userId;

    if (!prompt) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    if (!aiServices[model]) {
      return res.status(400).json({ message: `Model ${model} not supported` });
    }

    // Call the AI service
    const startTime = Date.now();
    const result = await aiServices[model].generateImage(prompt);
    const processingTime = Date.now() - startTime;

    // Save to GeneratedContent
    const content = new GeneratedContent({
      userId,
      contentType: "image",
      aiModel: model,
      prompt,
      result: result.data,
      metadata: {
        processingTime,
        tokensUsed: 0,
        parameters: { model },
      },
    });

    await content.save();

    // Update user API usage
    await User.findByIdAndUpdate(userId, {
      $inc: { [`apiUsage.${model}`]: 1 },
    });

    res.json({
      success: true,
      contentId: content._id,
      result: result.data,
      processingTime,
      model,
    });
  } catch (error) {
    console.error("Image generation error:", error);
    next(error);
  }
};

export const getGeneratedContent = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { contentType, model } = req.query;

    let query = { userId };

    if (contentType) query.contentType = contentType;
    if (model) query.aiModel = model;

    const content = await GeneratedContent.find(query)
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      count: content.length,
      content,
    });
  } catch (error) {
    next(error);
  }
};

export const bookmarkContent = async (req, res, next) => {
  try {
    const { contentId } = req.params;
    const userId = req.user.userId;

    const content = await GeneratedContent.findByIdAndUpdate(
      contentId,
      { isBookmarked: true },
      { new: true },
    );

    if (!content) {
      return res.status(404).json({ message: "Content not found" });
    }

    res.json({
      success: true,
      message: "Content bookmarked",
      content,
    });
  } catch (error) {
    next(error);
  }
};
