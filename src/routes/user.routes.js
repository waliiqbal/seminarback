import express from "express";
import User from "../models/User.js";

const router = express.Router();

/**
 * POST - Create User
 */
router.post("/", async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // 🔍 CHECK: email already exists?
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "You have already submitted the form",
      });
    }

    // ✅ CREATE NEW USER
    const user = await User.create({
      name,
      email,
      phone,
    });

    return res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error("Create User Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


/**
 * GET - Get All Users
 */
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

export default router;
