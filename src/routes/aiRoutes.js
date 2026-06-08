import express from "express";
import {
  generateText,
  generateImage,
  getGeneratedContent,
  bookmarkContent,
} from "../controllers/aiController.js";
import authenticateToken from "../middleware/auth.js";

const router = express.Router();

router.post("/generate-text", generateText);
router.post("/generate-image", authenticateToken, generateImage);
router.get("/content", authenticateToken, getGeneratedContent);
router.post("/content/:contentId/bookmark", authenticateToken, bookmarkContent);

export default router;
