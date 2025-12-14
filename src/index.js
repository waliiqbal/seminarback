import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import userRoutes from "./routes/user.routes.js";
import donationRoutes from "./routes/donation.routes.js";

dotenv.config();

const app = express();

/* ✅ CORS — THIS IS ENOUGH */
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json());

/* ROUTES */
app.use("/api/users", userRoutes);
app.use("/api/donation", donationRoutes);

/* DB + SERVER */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on ${process.env.PORT}`);
    });
  })
  .catch(console.error);
