import express from "express";
import {
  createConversation,
  getConversations,
  getConversation,
  updateConversation,
  deleteConversation,
  addMessageToConversation,
} from "../controllers/conversationController.js";
import authenticateToken from "../middleware/auth.js";

const router = express.Router();

router.post("/", authenticateToken, createConversation);
router.get("/", authenticateToken, getConversations);
router.get("/:conversationId", authenticateToken, getConversation);
router.put("/:conversationId", authenticateToken, updateConversation);
router.delete("/:conversationId", authenticateToken, deleteConversation);
router.post(
  "/:conversationId/messages",
  authenticateToken,
  addMessageToConversation,
);

export default router;
