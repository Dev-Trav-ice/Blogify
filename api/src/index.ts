import "dotenv/config";
import mongoose from "mongoose";

import app from "./app";

const PORT = process.env.PORT || 8080;

// Database connection
const connectDb = async () => {
  try {
    const databaseUrl = process.env.DATABASE_URL?.toString();

    if (!databaseUrl) {
      return console.error("Missing database url");
    }
    await mongoose.connect(databaseUrl);
    console.log("Database connected");
  } catch (error) {
    console.log("Database failed to connect \n", error);
  }
};

connectDb();

// server listening
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
