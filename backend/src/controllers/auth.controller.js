import { registerUser, loginUser } from "../services/auth.service.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import nodemailer from "nodemailer";

export const register = async (req, res) => {
  try {
    const user = await registerUser(req.body);
    console.log("User Registered:", user);
    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || typeof email !== "string" || !password || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Email and password are required text fields."
      });
    }

    const user = await loginUser({ email, password });

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    // set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email || typeof email !== "string" || !email.trim()) {
      return res.status(400).json({ success: false, message: "Email is a required text field." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found with this email" });
    }

    // Generate random 6 digit code
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes expiry

    user.resetPasswordOtp = otp;
    user.resetPasswordOtpExpiry = expiry;
    await user.save();

    console.log(`\n==============================================`);
    console.log(`[OTP RESET SYSTEM] OTP code for ${email} is: ${otp}`);
    console.log(`==============================================\n`);

    // Send real email using Nodemailer SMTP
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: smtpUser,
            pass: smtpPass
          }
        });

        const mailOptions = {
          from: `"Veltrix Security" <${smtpUser}>`,
          to: email.trim(),
          subject: "Veltrix Password Reset Verification OTP",
          html: `
            <div style="background-color: #f8fafc; padding: 40px 10px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; min-height: 100%; width: 100%;">
              <div style="max-width: 500px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05); border: 1px solid #f1f5f9;">
                <!-- Header Banner -->
                <div style="background-color: #002f34; padding: 32px; text-align: center;">
                  <h2 style="color: #ffffff; margin: 0; font-size: 26px; font-weight: 800; letter-spacing: 0.5px;">Veltrix</h2>
                  <p style="color: #00a49f; margin: 4px 0 0; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.5px;">Security Verification</p>
                </div>
                
                <!-- Body Content -->
                <div style="padding: 40px 32px;">
                  <h3 style="color: #0f172a; margin: 0 0 16px; font-size: 20px; font-weight: 700; line-height: 1.3;">Reset Your Password</h3>
                  <p style="color: #475569; margin: 0 0 24px; font-size: 15px; line-height: 1.6;">We received a request to reset the password for your Veltrix account. Use the verification code below to proceed:</p>
                  
                  <!-- OTP Display Box -->
                  <div style="text-align: center; margin: 32px 0;">
                    <div style="display: inline-block; background-color: #f0fdfa; border: 2px dashed #00a49f; border-radius: 12px; padding: 16px 36px;">
                      <span style="font-family: 'Courier New', Courier, monospace; font-size: 38px; font-weight: 800; letter-spacing: 8px; color: #0f172a; display: block; margin-left: 8px;">${otp}</span>
                    </div>
                    <p style="color: #94a3b8; margin: 12px 0 0; font-size: 13px;">This code will expire in <strong style="color: #64748b;">10 minutes</strong></p>
                  </div>
                  
                  <p style="font-size: 15px; color: #475569; line-height: 1.6; margin-bottom: 32px;">If you did not request a password reset, you can safely ignore this email. Your password will remain unchanged.</p>
                  
                  <hr style="border: 0; border-top: 1px solid #f1f5f9; margin: 0 0 24px;" />
                  
                  <!-- Footer Notice -->
                  <p style="color: #94a3b8; margin: 0; font-size: 12px; line-height: 1.5; text-align: center;">This is an automated security message from Veltrix. Please do not reply directly to this email.</p>
                </div>
              </div>
            </div>
          `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log("[NODEMAILER EMAIL SENT SUCCESS]", info.messageId);
      } catch (err) {
        console.error("Failed to send real email via Nodemailer:", err);
      }
    }

    res.status(200).json({
      success: true,
      message: "OTP code sent to your registered email successfully.",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({ success: false, message: "Email, OTP code, and New Password are required." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found with this email." });
    }

    if (!user.resetPasswordOtp || user.resetPasswordOtp !== otp.trim()) {
      return res.status(400).json({ success: false, message: "Invalid OTP code." });
    }

    if (!user.resetPasswordOtpExpiry || new Date() > user.resetPasswordOtpExpiry) {
      return res.status(400).json({ success: false, message: "OTP has expired. Please request a new one." });
    }

    if (newPassword.trim().length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters." });
    }

    // Hash and update
    const hashed = await bcrypt.hash(newPassword.trim(), 10);
    user.password = hashed;
    user.resetPasswordOtp = "";
    user.resetPasswordOtpExpiry = null;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password reset successful! You can now log in with your new password.",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const logout = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    res.status(200).json({
      success: true,
      message: "Logged out successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: req.user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};