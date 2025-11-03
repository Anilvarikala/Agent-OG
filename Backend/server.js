import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URL;

if (!MONGODB_URI) {
  console.error("MONGODB_URI missing in .env");
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI, { autoIndex: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connect error", err);
    process.exit(1);
  });

// routes
app.use("/api/auth", authRoutes);

// protected example
import { auth } from "./middleware/auth.js";
app.get("/api/auth/me", auth, async (req, res) => {
  // simple me endpoint
  res.json({ id: req.user.id, email: req.user.email });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
