import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { ADMINS } from "../config/adminConfig.js";

const router = express.Router();

// REGISTER – users only
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!email.endsWith("@sseptp.org")) {
    return res.status(400).json({ msg: "Only @sseptp.org emails allowed" });
  }

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed });

  res.json({ msg: "Registration successful" });
});

// LOGIN – users + admins
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // 🔐 CHECK ADMIN FIRST
  const admin = ADMINS.find(
    a => a.email === email && a.password === password
  );

  if (admin) {
    const token = jwt.sign(
      { email, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    return res.json({ token, role: "admin" });
  }

  // 👤 CHECK USER
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ msg: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ msg: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user._id, role: "user" },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token, role: "user" });
});

export default router;
