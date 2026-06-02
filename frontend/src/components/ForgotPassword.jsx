import { useNavigate, Link } from "react-router-dom";
import { forgotPassword, resetPassword } from "../APIS/authApi";
import { useState, useEffect } from "react";
import { useToast } from "../context/ToastContext";
import { LockIcon } from "./SvgIcons";
import "./ForgotPassword.css";

function ForgotPassword() {
  const [userEmail, setUserEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1); // 1: Send OTP, 2: Verify & Reset
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Tick down the resend countdown timer every second
  useEffect(() => {
    let interval = null;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  // Email validation helper
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleRequestOtp = async (e) => {
    if (e) e.preventDefault();
    
    if (!userEmail.trim()) {
      addToast("Please enter your email address.", "error");
      return;
    }
    if (!isValidEmail(userEmail)) {
      addToast("Please enter a valid email address.", "error");
      return;
    }

    setLoading(true);
    try {
      const res = await forgotPassword(userEmail.trim());
      addToast(res.message || "OTP code sent to your email successfully.", "success");
      setStep(2);
      setResendTimer(60); // Start 60-second countdown lockout
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to send verification code. Please try again.";
      addToast(errorMessage, "error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    if (!otp.trim()) {
      addToast("Please enter the 6-digit verification code.", "error");
      return;
    }
    if (otp.trim().length !== 6) {
      addToast("OTP code must be exactly 6 digits.", "error");
      return;
    }
    if (!newPassword.trim()) {
      addToast("Please enter a new password.", "error");
      return;
    }
    if (newPassword.trim().length < 6) {
      addToast("Password must be at least 6 characters.", "error");
      return;
    }

    setLoading(true);
    try {
      const res = await resetPassword(userEmail.trim(), otp.trim(), newPassword.trim());
      addToast(res.message || "Password reset successful! Redirecting to login...", "success");
      
      // Clear inputs
      setUserEmail("");
      setOtp("");
      setNewPassword("");
      
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Password reset failed. Please check the code and try again.";
      addToast(errorMessage, "error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-wrapper">
      <div className="forgot-password-container">
        {/* Icon Header */}
        <div className="forgot-password-icon">
          <LockIcon size={48} className="forgot-lock-icon" />
        </div>

        {/* Dynamic Titles */}
        <h1 className="forgot-password-title">
          {step === 1 ? "Forgot Password?" : "Verify Security Code"}
        </h1>

        {/* Dynamic Descriptive Instructions */}
        <p className="forgot-password-description">
          {step === 1
            ? "Enter your registered email address below. We will send you a 6-digit One-Time Password (OTP) to verify your identity."
            : `We have sent a 6-digit verification code to ${userEmail}. Please enter the code and choose a new password.`}
        </p>

        {step === 1 ? (
          /* Step 1: Request OTP Form */
          <form onSubmit={handleRequestOtp} className="forgot-password-form">
            <div className="form-group">
              <label htmlFor="fp_email">Email Address</label>
              <input
                id="fp_email"
                type="email"
                placeholder="e.g., name@example.com"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button type="submit" className="reset-btn" disabled={loading}>
              {loading ? "Sending OTP Code..." : "Send Verification OTP"}
            </button>
          </form>
        ) : (
          /* Step 2: Verify & Reset Password Form */
          <form onSubmit={handleResetPasswordSubmit} className="forgot-password-form">
            <div className="form-group">
              <label htmlFor="fp_otp">6-Digit Verification Code (OTP)</label>
              <input
                id="fp_otp"
                type="text"
                maxLength="6"
                placeholder="Enter 6-digit OTP code"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} // Only digits
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="fp_new_password">New Secure Password</label>
              <input
                id="fp_new_password"
                type="password"
                placeholder="Minimum 6 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button type="submit" className="reset-btn" disabled={loading}>
              {loading ? "Verifying & Resetting..." : "Verify & Reset Password"}
            </button>

            <button 
              type="button" 
              className="resend-otp-btn"
              onClick={handleRequestOtp}
              disabled={loading || resendTimer > 0}
            >
              {resendTimer > 0 ? `Resend Code in ${resendTimer}s` : "Resend OTP Code"}
            </button>
          </form>
        )}

        {/* Back to Login Link */}
        <Link to="/login" className="back-to-login">
          ← Back to Login
        </Link>
      </div>
    </div>
  );
}

export default ForgotPassword;