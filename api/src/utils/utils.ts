import "dotenv/config";
import jwt, { JwtPayload } from "jsonwebtoken";
import { AppError } from "./appError";
import { Response, Request } from "express";

export const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000);
};

export const generateJwt = (userId: string): string => {
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new AppError("JWT secret is not configured", 500);
  }

  return jwt.sign({ id: userId }, jwtSecret, {
    expiresIn: "7d",
  });
};

export const sendCookie = (
  res: Response,
  token: string,
  message: string,
  user: object,
) => {
  return res
    .cookie("user_token", token, {
      httpOnly: true,
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "development" ? "lax" : "none",
    })
    .status(200)
    .json({ message, user });
};

export const getAuth = (req: Request, res: Response) => {
  const token = req.cookies.user_token;

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  const secretKey = process.env.JWT_SECRET || "";

  try {
    const decoded = jwt.verify(token, secretKey) as JwtPayload;

    const userId = decoded.id.toString();

    return userId;
  } catch (err) {
    return res.status(403).json({ message: "Token invalid or expired" });
  }
};
