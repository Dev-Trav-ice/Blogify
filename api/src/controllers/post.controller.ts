import "dotenv/config";

import Post from "../models/post.model";
import { asyncHandler } from "../utils/asyncHandler";
import { AppError } from "../utils/appError";
import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { getAuth } from "../utils/utils";
import slugify from "slugify";
import { nanoid } from "nanoid";

export const createPost = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { title, description } = req.body;

    if (!title || !description)
      return next(new AppError("Please fill in all the fields", 400));

    const userId = getAuth(req, res);

    const newPost = new Post({
      title,
      description,
      user: userId,
    });

    newPost.slug = `${slugify(title, { lower: true })}-${nanoid(8)}`;

    await newPost.save();

    return res.status(201).json({
      message: "Post created",
      post: newPost,
    });
  },
);

export const editPost = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {},
);

export const deletePost = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {},
);

export const getPosts = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const posts = await Post.find().populate({
      path: "user",
      select: "_id email username profilePic",
    });

    return res.status(200).json(posts);
  },
);

export const getPost = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { slug } = req.params;

    if (!slug) return next(new AppError("missing slug", 400));

    const post = await Post.findOne({ slug });

    return res.status(200).json(post);
  },
);

export const featuredPosts = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const posts = await Post.find({ featured: true })
      .populate({
        path: "user",
        select: "_id email username profilePic",
      })
      .exec();

    if (!posts.length) {
      return next(new AppError("No featured posts found", 404));
    }

    return res.status(200).json(posts);
  },
);
