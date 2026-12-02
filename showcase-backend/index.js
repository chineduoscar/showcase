import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import contactRoute from "./routes/contact.route.js";
import authRoute from "./routes/auth.route.js";
import userRoute from "./routes/user.route.js";
import analyticsRoute from "./routes/analytics.route.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3011;
const FRONTEND_URL = process.env.FRONTEND_URL;

app.use(express.json());

app.use(
  cors({
    origin: [FRONTEND_URL],
  }),
);
app.use("/api/contact", contactRoute);
app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);
app.use("/api/analytics", analyticsRoute);

const start = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  console.log("Connected to MongoDB");
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

start();
