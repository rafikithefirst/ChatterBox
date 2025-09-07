import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendMail, generateOTP } from "../utils/sendEmail.js";


export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please provide all fields" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Generate OTP & expiration
    const { otp, otpExpires } = generateOTP();

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user 
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      otp,
      otpExpires,
    });

    // Send verification email
    try {
      const mailObj = {
        mailFrom: `ChatterBox ${process.env.EMAIL_USER}`,
        mailTo: email,
        subject: "Welcome to ChatterBox – Verify Your Account",
        body: `
          <h1>Welcome to <strong>ChatterBox</strong>, ${name} 🎉</h1>
          <p>Thanks for joining the conversation! Use the OTP below to verify your account:</p>
          <h2 style="color:#ff6600;">${otp}</h2>
          <p>Once verified, you’ll be able to create posts and share your thoughts.</p>
          <p>If you didn’t request this, please ignore this email.</p>
          <br/>
          <small>For support, contact us at ${process.env.SUPPORT_EMAIL}</small>
        `,
      };

      await sendMail(mailObj);
    } catch (err) {
      console.error("Email error:", err);
    }

    res.status(201).json({
      message: "User created successfully. Please verify your email.",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role, 
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    // Generate JWT
    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    // Set cookie
    res
      .cookie("accessToken", token, {
        httpOnly: true,
        sameSite: "strict",
      })
      .status(200)
      .json({
        message: "Logged in successfully",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const logoutUser = (req, res) => {
  res.clearCookie("accessToken");
  res.status(200).json({ message: "Logged out successfully" });
};
