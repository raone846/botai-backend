import { Conversation } from "../models/Conversation.js";

export const createConversation = async (req, res, next) => {
  try {
    const { title, aiModel = "huggingface", topic = "text" } = req.body;
    const userId = req.user.userId;

    const conversation = new Conversation({
      userId,
      title: title || `Conversation with ${aiModel}`,
      aiModel,
      topic,
    });

    await conversation.save();

    res.status(201).json({
      success: true,
      message: "Conversation created",
      conversation,
    });
  } catch (error) {
    next(error);
  }
};

export const getConversations = async (req, res, next) => {
  try {
    const userId = req.user.userId;

    const conversations = await Conversation.find({ userId })
      .sort({ updatedAt: -1 })
      .select("_id title aiModel topic createdAt updatedAt");

    res.json({
      success: true,
      count: conversations.length,
      conversations,
    });
  } catch (error) {
    next(error);
  }
};

export const getConversation = async (req, res, next) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user.userId;

    const conversation = await Conversation.findOne({
      _id: conversationId,
      userId,
    });

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    res.json({
      success: true,
      conversation,
    });
  } catch (error) {
    next(error);
  }
};

export const updateConversation = async (req, res, next) => {
  try {
    const { conversationId } = req.params;
    const { title } = req.body;
    const userId = req.user.userId;

    const conversation = await Conversation.findOneAndUpdate(
      { _id: conversationId, userId },
      { title },
      { new: true },
    );

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    res.json({
      success: true,
      message: "Conversation updated",
      conversation,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteConversation = async (req, res, next) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user.userId;

    const conversation = await Conversation.findOneAndDelete({
      _id: conversationId,
      userId,
    });

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    res.json({
      success: true,
      message: "Conversation deleted",
    });
  } catch (error) {
    next(error);
  }
};

export const addMessageToConversation = async (req, res, next) => {
  try {
    const { conversationId } = req.params;
    const { role, content, model } = req.body;
    const userId = req.user.userId;

    if (!role || !content) {
      return res.status(400).json({ message: "Role and content are required" });
    }

    const conversation = await Conversation.findOneAndUpdate(
      { _id: conversationId, userId },
      {
        $push: {
          messages: {
            role,
            content,
            model,
            timestamp: new Date(),
          },
        },
      },
      { new: true },
    );

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    res.json({
      success: true,
      message: "Message added",
      conversation,
    });
  } catch (error) {
    next(error);
  }
};
