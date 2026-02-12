import { Router } from "express";
import {
  createPost,
  deletePost,
  editPost,
  featuredPosts,
  getPost,
  getPosts,
} from "../controllers/post.controller";

const router = Router();

router.post("/new-post", createPost);
router.put("/edit/:id", editPost);
router.delete("/delete/:id", deletePost);
router.get("/", getPosts);
router.get("/featured", featuredPosts);
router.get("/:slug", getPost);

export default router;
