import User from "../models/User.js";
import { generateOTP, sendMail } from "../utils/sendEmail.js";

export const verifyOtp = async (req, res) => {
    const { otp, email } = req.body
    
    try {
        const user = await User.findOne({ email })
        if (!user) {
            res.status(400).json({ message: "User not found please register first to continue" })
            return
        }
        if (user.isVerified) return res.status(400).json({ message: "OTP is already verified" })

        if (user.otp !== otp) return res.status(400).json({ message: "OTP is incorrect" })
        if (user.otpExpires < Date.now()) return res.status(400).json({ message: "OTP is expired" })
        
        //verify otp
        user.otp = undefined
        user.otpExpires = undefined
        user.isVerified = true

        await user.save()
        res.status(200).json({ message: "OTP is verified, please proceed to login" })
    } catch (error) {
        res.status(500).json(error)
    }
}

export const resendOtp = async (req, res) => {
    const { email } = req.body
    try {
        const user = await User.findOne({ email })
        const { otp, otpExpires } = generateOTP()

        if (!user) {
            res.status(400).json({ message: "User not found please register first" })
            return
        }
        if (user.isVerified) return res.status(400).json({ message: "OTP is already verified" })

            const time = Date.now()

        if (time - user.lastOtpSentAt < 5 * 60 *1000 ) {
            return res
            .status(400)
            .json({ message: "Please wait 5 minutes before resending OTP." })
        }
        user.otp = otp
        user.otpExpires = otpExpires
        user.lastOtpSentAt = time
        await user.save()
    
   await sendMail({
  mailFrom: `ChatterBox ${process.env.EMAIL_USER}`,
  mailTo: email,
  subject: "ChatterBox - Your New OTP Code",
  body: `
    <h2>Hey ${name}, welcome back to ChatterBox 👋</h2>
    <p>Your new one-time password (OTP) is:</p>
    <h3 style="color:#ff6600;">${otp}</h3>
    <p>Use this code to verify your account and continue sharing your thoughts with the community.</p>
    <p>If you didn’t request this, please ignore this email.</p>
    <br/>
    <small>Need help? Reach out at ${process.env.SUPPORT_EMAIL}</small>
  `,
});


        res.status(200).json({ message: "New OTP sent successfully" })
    } catch (error) {
        console.log(error)
    }
    }