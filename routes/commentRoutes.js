import express from 'express';;
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {
  addComment,
  listCommentsForPost,
  hideComment,
  deleteComment,
} from "../controllers/commentController.js";

const router = express.Router();

// Public routes
router.get("/post/:postId", listCommentsForPost)  

// Protected routes
      .post("/", authMiddleware, addComment)      
      .put("/:id/hide", authMiddleware, hideComment) 
      .delete("/:id", authMiddleware, deleteComment)

export default router;
