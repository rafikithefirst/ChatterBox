import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    bio: { type: String, default: "" },
    imageUrl: { type: String, default: "" },

    // OTP & Verification
    otp: String,
    otpExpires: Date,
    lastOtpSentAt: Date,
    isVerified: { type: Boolean, default: false },

    // Password reset
    passwordResetToken: String,
    passwordResetExpires: Date,

  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
