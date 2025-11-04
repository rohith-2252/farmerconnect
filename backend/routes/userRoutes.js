import express from "express";
import User from "../models/user.js";

const router = express.Router();

// POST /api/users/register
router.post("/register", async (req, res) => {
  try {
    const { name, phone, password, lang } = req.body;
    if (!name || !phone || !password)
      return res.status(400).json({ message: "All fields required" });

    // check if user exists
    let user = await User.findOne({ phone });
    if (user) return res.status(400).json({ message: "User already exists" });

    user = new User({ name, phone, password, lang });
    await user.save();

    res.status(201).json({ message: "User registered", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
