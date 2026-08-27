<<<<<<< Updated upstream
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../APIS/authApi";
import { useState } from "react";
=======
import { useNavigate, Link } from "react-router-dom";
import { forgotPassword, resetPassword } from "../APIS/authApi";
import { useState, useEffect } from "react";
import { useToast } from "../context/ToastContext";
import AuthModalWrapper from "./AuthModalWrapper";
import { LockIcon } from "./SvgIcons";
>>>>>>> Stashed changes
import "./ForgotPassword.css";

function ForgotPassword() {
  const [userEmail, setUserEmail] = useState("");
<<<<<<< Updated upstream
=======
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);
>>>>>>> Stashed changes
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

<<<<<<< Updated upstream
  // Email validation
=======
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

>>>>>>> Stashed changes
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

<<<<<<< Updated upstream
  const handleSubmit = async (e) => {
=======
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
      setResendTimer(60);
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
>>>>>>> Stashed changes
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!userEmail.trim()) {
      setError("Please enter your email address");
      return;
    }

    if (!isValidEmail(userEmail)) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);

    try {
<<<<<<< Updated upstream
      const res = await forgotPassword(userEmail);

      setSuccess(res.message || "Password reset link sent to your email");
=======
      const res = await resetPassword(userEmail.trim(), otp.trim(), newPassword.trim());
      addToast(res.message || "Password reset successful! Redirecting to login...", "success");
      
>>>>>>> Stashed changes
      setUserEmail("");

      // Optional: Redirect after success
      setTimeout(() => {
        navigate("/login");
      }, 2500);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Password reset failed. Please try again.";

      setError(errorMessage);
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
<<<<<<< Updated upstream
    <div className="forgot-password-wrapper">
      <div className="forgot-password-container">
        {/* Icon */}
        <div className="forgot-password-icon">🔐</div>

        {/* Title */}
        <h1 className="forgot-password-title">Reset Password</h1>

        {/* Description */}
        <p className="forgot-password-description">
          Enter your email address and we'll send you a link to reset your password.
        </p>

        {/* Error Message */}
        {error && <div className="error-message">{error}</div>}

        {/* Success Message */}
        {success && <div className="success-message">{success}</div>}

        {/* Form */}
        <form onSubmit={handleSubmit} className="forgot-password-form">
          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="fp_email">Email Address</label>
            <input
              id="fp_email"
              type="email"
              placeholder="Enter your email address"
              value={userEmail}
              onChange={(e) => {
                setUserEmail(e.target.value);
                if (error) setError("");
              }}
              required
              disabled={loading}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="reset-btn"
            disabled={loading}
          >
            {loading ? "Sending..." : "Reset Password"}
          </button>
        </form>

        {/* Back to Login Link */}
        <a href="/login" className="back-to-login">
          ← Back to Login
        </a>
=======
    <AuthModalWrapper>
      <div className="split-forgot-card-inner auth-form-animated">
        
        {/* Left Side: Visual Hero Card */}
        <div className="forgot-hero-panel">
          <div className="hero-badge-overlay">
            <span className="hero-brand-v">V</span>
            <span className="hero-brand-name">VELTRIX</span>
          </div>
          <div className="hero-bottom-caption">
            <h2>Account Security Center</h2>
            <p>Recover access to your merchant account with 6-digit email OTP verification.</p>
          </div>
        </div>

        {/* Right Side: Form Panel */}
        <div className="forgot-form-panel">
          
          {/* Top Bar with Login Link */}
          <div className="forgot-top-bar">
            <Link to="/login" className="top-login-back-btn">
              ← Back to Sign In
            </Link>
          </div>

          <div className="forgot-header-content">
            <div className="lock-icon-wrap">
              <LockIcon size={32} color="#00a49f" />
            </div>
            <h1 className="form-main-title">
              {step === 1 ? "Reset Password" : "Verify Security OTP"}
            </h1>
            <p className="form-sub-title">
              {step === 1
                ? "Enter your registered email below to receive a 6-digit reset code."
                : `We have sent a verification code to ${userEmail}. Enter code & new password.`}
            </p>
          </div>

          {step === 1 ? (
            <form onSubmit={handleRequestOtp} className="modern-forgot-form" noValidate>
              <div className="form-field-box">
                <label htmlFor="fp_email">Email Address *</label>
                <input
                  id="fp_email"
                  type="email"
                  placeholder="e.g. name@example.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <button type="submit" className="forgot-dark-pill-btn" disabled={loading}>
                {loading ? "Sending OTP..." : "Send Verification Code"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetPasswordSubmit} className="modern-forgot-form" noValidate>
              <div className="form-field-box">
                <label htmlFor="fp_otp">6-Digit Verification Code (OTP) *</label>
                <input
                  id="fp_otp"
                  type="text"
                  maxLength="6"
                  placeholder="Enter 6-digit code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-field-box margin-top-12">
                <label htmlFor="fp_new_password">New Secure Password *</label>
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

              <button type="submit" className="forgot-dark-pill-btn" disabled={loading}>
                {loading ? "Verifying..." : "Verify & Reset Password"}
              </button>

              <button 
                type="button" 
                className="resend-otp-link-btn"
                onClick={handleRequestOtp}
                disabled={loading || resendTimer > 0}
              >
                {resendTimer > 0 ? `Resend OTP Code in ${resendTimer}s` : "Resend OTP Code"}
              </button>
            </form>
          )}

        </div>

>>>>>>> Stashed changes
      </div>
    </AuthModalWrapper>
  );
}

export default ForgotPassword;