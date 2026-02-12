import { Response, Request, NextFunction } from "express";
import bcrypt from "bcryptjs";

import User from "../models/user.model";
import { asyncHandler } from "../utils/asyncHandler";
import { AppError } from "../utils/appError";
import { generateJwt, generateOtp, sendCookie } from "../utils/utils";
import { sendOtpEmail } from "../utils/email";

export const signUp = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { username, email, password, confirmPassword } = req.body;

    if (!username || !email || !password || !confirmPassword)
      return next(new AppError("Please fill in all the fields", 400));

    if (password.length < 6)
      return next(new AppError("Password must be 6 characters or more", 400));

    if (password !== confirmPassword)
      return next(new AppError("The passwords dont match", 400));

    const userExists = await User.findOne({ email });

    if (userExists) return next(new AppError("email already registered", 400));

    const hashedPassword = bcrypt.hashSync(password, 12);
    const otp = generateOtp();
    const otpExpiry = new Date(Date.now() + 60 * 60 * 1000);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      otp,
      otpExpiry,
      profilePic: "https://www.gravatar.com/avatar/?d=identicon",
      provider: "local",
    });

    await newUser.save();

    const token = generateJwt(newUser._id.toString());
    const { password: userPass, ...filteredUser } = newUser.toObject();

    await sendOtpEmail(newUser.email, newUser.otp.toString());

    sendCookie(res, token, "Sign up successful", filteredUser);
  },
);

export const verifyOtp = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { otp, email } = req.body;

    if (!otp || !email) {
      return next(new AppError("Please enter the provided code", 400));
    }

    const userExists = await User.findOne({ email }).exec();

    if (!userExists) {
      return next(new AppError("User does not exist", 400));
    }

    if (userExists.otp !== otp.toString()) {
      return next(new AppError("Invalid verification code", 400));
    }

    const isExpired =
      !userExists.otpExpiry || Date.now() > userExists.otpExpiry.getTime();

    if (isExpired) {
      return next(new AppError("Code has expired. Request a new one.", 400));
    }

    userExists.isVerified = true;
    userExists.otp = "";
    userExists.otpExpiry = null;

    await userExists.save();

    const token = generateJwt(userExists._id.toString());

    const { password, ...filteredUser } = userExists.toObject();

    sendCookie(res, token, "Verification success", filteredUser);
  },
);

export const signIn = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    if (!email || !password)
      return next(new AppError("Please fill in all the fields", 400));

    const userExists = await User.findOne({ email });

    if (!userExists) return next(new AppError("User does not exist", 400));

    const comparePassword = bcrypt.compareSync(password, userExists.password);

    if (!comparePassword) return next(new AppError("Wrong credentials", 400));

    const token = generateJwt(userExists._id.toString());
    const { password: userPass, ...filteredUser } = userExists.toObject();

    sendCookie(res, token, "Sign in success", filteredUser);
  },
);

export const googleAuth = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {},
);

export const signOut = asyncHandler((res: Response) => {
  res.clearCookie("user_token", { path: "/" });

  return res.status(200).json({ message: "signout success" });
});
