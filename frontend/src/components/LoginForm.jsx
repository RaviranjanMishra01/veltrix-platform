import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../APIS/authApi";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import "./LoginForm.css";

function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await loginUser(formData);
      console.log("Login Success:", response);
      login(response.data);
      addToast("Welcome back! Logged in successfully.", "success");
      navigate("/");
    } catch (err) {
      console.error("Login Error:", err);
      const errMsg = err.response?.data?.message || "Login failed. Please try again.";
      addToast(errMsg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Sign in to your Veltrix account</p>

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
          </div>

          <div className="form-input-group margin-top-15">
            <div className="label-row">
              <label htmlFor="l_password">Password</label>
              <Link to="/forgot-password" className="forgot-pass-link">
                Forgot Password?
              </Link>
            </div>
            <input
              id="l_password"
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="login-submit-btn" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>

          <p className="register-link-text">
            Don't have an account?
            <Link to="/register" className="register-link">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
