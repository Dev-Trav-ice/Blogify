import { NextFunction } from "express";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      default: "",
    },
    username: {
      type: String,
    },
    profilePic: {
      type: String,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    otp: {
      type: String,
      default: "",
    },
    otpExpiry: {
      type: Date,
      default: null,
    },
    googleId: {
      type: String,
    },
    provider: {
      type: String,
      enum: ["local", "google"],
      required: true,
    },
  },
  { timestamps: true },
);

const user = mongoose.model("User", userSchema);
export default user;
