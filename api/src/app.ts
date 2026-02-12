import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { errorMiddleware } from "./middlewares/errorMiddleware";
import authRoutes from "./routes/auth.route";
import postRoutes from "./routes/post.route";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    credentials: true,
    origin: [process.env.FRONTEND_URL?.toString() || ""],
  }),
);
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined"));
}

// routes
app.use("/api/v1/users/auth", authRoutes);
app.use("/api/v1/posts", postRoutes);

// error middleware
app.use(errorMiddleware);

export default app;
