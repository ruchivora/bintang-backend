import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import route from "./routes/userRoute.js";

dotenv.config();

const app = express();
app.use(express.json());

const mongoUrl = process.env.MONGO_URL || "mongodb://root:example@mongo:27017/bintag_db?authSource=admin";
const PORT = process.env.PORT || 5004;

mongoose
  .connect(mongoUrl)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("Hello from Node.js + Express + MongoDB running fully inside Docker!");
});

app.use("/api/user", route);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
