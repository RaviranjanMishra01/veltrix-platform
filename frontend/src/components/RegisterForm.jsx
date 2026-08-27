import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../APIS/authApi";
<<<<<<< Updated upstream
=======
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import AuthModalWrapper from "./AuthModalWrapper";
>>>>>>> Stashed changes
import "./RegisterForm.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9]{10,15}$/;

function Register() {
  const navigate = useNavigate();
<<<<<<< Updated upstream
  const [detecting, setDetecting] = useState(false);
=======
  const { login } = useAuth();
  const { addToast } = useToast();
  
  const [loading, setLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

>>>>>>> Stashed changes
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

<<<<<<< Updated upstream
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          if (data && data.address) {
            const addr = data.address;
            
            // Build street address
            const street = [
              addr.road || "",
              addr.suburb || "",
              addr.neighbourhood || ""
            ].filter(Boolean).join(", ") || "Detected Street Address";

            // Extract city
            const cityVal = addr.city || addr.town || addr.village || addr.municipality || "";
            // Extract state
            const stateVal = addr.state || addr.state_district || "";
            // Extract postcode
            const zipVal = addr.postcode || "";
            // Extract country
            const countryVal = addr.country || "";

            setFormData((prev) => ({
              ...prev,
              shippingAddress: street,
              city: cityVal,
              state: stateVal,
              zipCode: zipVal,
              country: countryVal,
            }));
          } else {
            alert("Unable to retrieve address from coordinates.");
          }
        } catch (err) {
          console.error("Reverse geocoding error:", err);
          alert("Failed to retrieve location address details.");
        } finally {
          setDetecting(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        alert("Location access denied or unavailable.");
        setDetecting(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };
=======
  const [fieldErrors, setFieldErrors] = useState({});
>>>>>>> Stashed changes

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = "Full Name is required.";
    } else if (formData.name.trim().length < 2) {
      errors.name = "Full Name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    const cleanPhone = formData.phone.trim().replace(/[\s-]/g, "");
    if (!cleanPhone) {
      errors.phone = "Mobile Number is required.";
    } else if (!PHONE_REGEX.test(cleanPhone)) {
      errors.phone = "Enter a valid 10-15 digit mobile number.";
    }

    if (!formData.password) {
      errors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    if (!agreeTerms) {
      errors.agreeTerms = "You must agree to the Terms & Privacy Policy.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      addToast("Please fill in all required fields correctly.", "error");
      return;
    }

    try {
<<<<<<< Updated upstream
      const res = await registerUser(formData);
      console.log(res);
      alert("User Registered Successfully. Redirecting to login...");
      navigate("/login");
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Registration Failed: " + (err.response?.data?.message || err.message));
=======
      setLoading(true);

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        password: formData.password,
      };

      const res = await registerUser(payload);
      
      if (res.data) {
        login(res.data);
      }

      addToast(res.message || "Account created successfully! Welcome to Veltrix.", "success");
      navigate("/");
    } catch (err) {
      const errMsg = err.response?.data?.message || err.message || "Registration failed. Please try again.";
      addToast(errMsg, "error");
    } finally {
      setLoading(false);
>>>>>>> Stashed changes
    }
  };

  return (
    <AuthModalWrapper>
      <div className="split-register-card-inner auth-form-animated">
        
        {/* Left Side: Visual Hero Card */}
        <div className="register-hero-panel">
          <div className="hero-badge-overlay">
            <span className="hero-brand-v">V</span>
            <span className="hero-brand-name">VELTRIX</span>
          </div>
          <div className="hero-bottom-caption">
            <h2>Join Veltrix Platform</h2>
            <p>Buy, sell, and manage verified classified listings in your city.</p>
          </div>
        </div>

        {/* Right Side: Form Panel */}
        <div className="register-form-panel">
          
          {/* Top Bar with Sign In Link */}
          <div className="register-top-bar">
            <span className="already-text">Already have an account?</span>
            <Link to="/login" className="top-signin-btn">
              Sign In
            </Link>
          </div>

          <div className="register-header-content">
            <h1 className="form-main-title">Create Account</h1>
            <p className="form-sub-title">Enter your details below to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="modern-reg-form" noValidate>
            
            {/* Full Name */}
            <div className={`form-field-box ${fieldErrors.name ? "error-state" : ""}`}>
              <label htmlFor="r_name">Full Name *</label>
              <input
                id="r_name"
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              {fieldErrors.name && <span className="field-error-text">{fieldErrors.name}</span>}
            </div>

            {/* Email */}
            <div className={`form-field-box ${fieldErrors.email ? "error-state" : ""}`}>
              <label htmlFor="r_email">Email *</label>
              <input
                id="r_email"
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
              {fieldErrors.email && <span className="field-error-text">{fieldErrors.email}</span>}
            </div>

            {/* Mobile Number */}
            <div className={`form-field-box ${fieldErrors.phone ? "error-state" : ""}`}>
              <label htmlFor="r_phone">Mobile Number *</label>
              <input
                id="r_phone"
                type="tel"
                name="phone"
                placeholder="Enter mobile number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
<<<<<<< Updated upstream
            </div>
          </div>

          <h3 className="register-section-title margin-top-20">Merchant & Shipping Info</h3>
          
          <button
            type="button"
            onClick={handleDetectLocation}
            className="detect-location-btn animate-pulse"
            disabled={detecting}
          >
            {detecting ? "⏳ Auto-Detecting Location..." : "📍 Auto-Detect Current Location"}
          </button>
          
          <div className="form-grid-two">
            <div className="form-input-group">
              <label htmlFor="r_biz">Store / Business Name</label>
              <input
                id="r_biz"
                type="text"
                name="businessName"
                placeholder="E.g., Veltrix Elite"
                value={formData.businessName}
                onChange={handleChange}
                required
              />
=======
              {fieldErrors.phone && <span className="field-error-text">{fieldErrors.phone}</span>}
>>>>>>> Stashed changes
            </div>

            <div className="input-grid-row">
              {/* Password */}
              <div className={`form-field-box ${fieldErrors.password ? "error-state" : ""}`}>
                <label htmlFor="r_password">Password *</label>
                <input
                  id="r_password"
                  type="password"
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                {fieldErrors.password && <span className="field-error-text">{fieldErrors.password}</span>}
              </div>

              {/* Confirm Password */}
              <div className={`form-field-box ${fieldErrors.confirmPassword ? "error-state" : ""}`}>
                <label htmlFor="r_confirmPassword">Confirm Password *</label>
                <input
                  id="r_confirmPassword"
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
                {fieldErrors.confirmPassword && (
                  <span className="field-error-text">{fieldErrors.confirmPassword}</span>
                )}
              </div>
            </div>

            {/* Terms Agreement Checkbox */}
            <div className="terms-checkbox-row">
              <label className="terms-label">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => {
                    setAgreeTerms(e.target.checked);
                    if (fieldErrors.agreeTerms) {
                      setFieldErrors((prev) => ({ ...prev, agreeTerms: "" }));
                    }
                  }}
                />
                <span>
                  I agree to <Link to="/terms" className="terms-link">Terms</Link> & <Link to="/privacy" className="terms-link">Privacy Policy</Link>
                </span>
              </label>
              {fieldErrors.agreeTerms && (
                <span className="field-error-text block-error">{fieldErrors.agreeTerms}</span>
              )}
            </div>

            {/* Create Account Action Pill Button */}
            <button
              type="submit"
              className="signup-dark-pill-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

        </div>

      </div>
    </AuthModalWrapper>
  );
}

export default Register;
