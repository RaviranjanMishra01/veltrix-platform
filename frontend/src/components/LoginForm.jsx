import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../APIS/authApi";
import { useAuth } from "../context/AuthContext";
<<<<<<< Updated upstream
=======
import { useToast } from "../context/ToastContext";
import AuthModalWrapper from "./AuthModalWrapper";
>>>>>>> Stashed changes
import "./LoginForm.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
<<<<<<< Updated upstream

    setError("");
=======
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.email.trim()) {
      errors.email = "Email Address is required.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      errors.password = "Password is required.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
>>>>>>> Stashed changes
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      addToast("Please fill in valid email and password.", "error");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await loginUser({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      login(response.data);
      navigate("/");
    } catch (err) {
      console.error("Login Error:", err);
<<<<<<< Updated upstream
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
      );
=======
      const errMsg = err.response?.data?.message || err.message || "Invalid email or password.";
      addToast(errMsg, "error");
>>>>>>> Stashed changes
    } finally {
      setLoading(false);
    }
  };

  const handleSocialMockClick = (provider) => {
    addToast(`${provider} Sign In is coming soon! Please use your email below.`, "info");
  };

  return (
<<<<<<< Updated upstream
    <div className="login-page-wrapper">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Sign in to your Veltrix account</p>

        {error && (
          <div className="login-error-alert">
            <span>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-input-group">
            <label htmlFor="l_email">Email Address</label>
            <input
              id="l_email"
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
=======
    <AuthModalWrapper>
      <div className="split-login-card-inner auth-form-animated">
        
        {/* Left Side: Visual Hero Card */}
        <div className="login-hero-panel">
          <div className="hero-badge-overlay">
            <span className="hero-brand-v">V</span>
            <span className="hero-brand-name">VELTRIX</span>
>>>>>>> Stashed changes
          </div>
          <div className="hero-bottom-caption">
            <h2>Welcome Back to Veltrix</h2>
            <p>Access your seller dashboard, track active classified listings, and process orders.</p>
          </div>
        </div>

        {/* Right Side: Form Panel */}
        <div className="login-form-panel">
          
          {/* Top Bar with Sign Up Button */}
          <div className="login-top-bar">
            <span className="already-text">Don't have an account?</span>
            <Link to="/register" className="top-signup-btn">
              Sign Up
            </Link>
          </div>

          <div className="login-header-content">
            <h1 className="form-main-title">Sign In</h1>
            <p className="form-sub-title">Enter your details to access your account</p>
          </div>

          {/* Social Sign In Mock Buttons */}
          <div className="social-login-row">
            <button
              type="button"
              className="social-btn google-btn"
              onClick={() => handleSocialMockClick("Google")}
            >
              <svg className="social-icon" width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Sign In With Google</span>
            </button>

            <button
              type="button"
              className="social-btn facebook-btn"
              onClick={() => handleSocialMockClick("Facebook")}
            >
              <svg className="social-icon" width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Sign In With Facebook</span>
            </button>
          </div>

          <div className="divider-line-row">
            <span>or sign in with email</span>
          </div>

          <form onSubmit={handleSubmit} className="modern-login-form" noValidate>
            
            {/* Email Address */}
            <div className={`form-field-box ${fieldErrors.email ? "error-state" : ""}`}>
              <label htmlFor="l_email">Email Address *</label>
              <input
                id="l_email"
                type="email"
                name="email"
                placeholder="Enter registered email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              {fieldErrors.email && <span className="field-error-text">{fieldErrors.email}</span>}
            </div>

            {/* Password */}
            <div className={`form-field-box margin-top-15 ${fieldErrors.password ? "error-state" : ""}`}>
              <div className="label-row-split">
                <label htmlFor="l_password">Password *</label>
                <Link to="/forgot-password" className="forgot-link">
                  Forgot Password?
                </Link>
              </div>
              <input
                id="l_password"
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              {fieldErrors.password && <span className="field-error-text">{fieldErrors.password}</span>}
            </div>

            {/* Dark Pill Submit Action */}
            <button type="submit" className="login-dark-pill-btn" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>

          </form>

        </div>

      </div>
    </AuthModalWrapper>
  );
}

export default LoginForm;
