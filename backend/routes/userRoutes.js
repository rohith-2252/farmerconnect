// ./routes/userRoutes.js
import express from "express";
import User from "../models/user.js";

const router = express.Router();

// POST /api/users/register  → Signup
router.post("/register", async (req, res) => {
  try {
    const { username, email, phone, password, lang } = req.body;
    if (!username || !email || !phone || !password)
      return res.status(400).json({ message: "All fields are required" });

    // Check if user exists
    let existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const user = new User({ username, email, phone, password, lang });
    await user.save();

    res.status(201).json({ message: "User registered successfully", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/users/login  → Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.password !== password)
      return res.status(401).json({ message: "Invalid credentials" });

    res.json({ message: "Login successful", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
