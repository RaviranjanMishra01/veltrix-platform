import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../APIS/authApi";
import { useToast } from "../context/ToastContext";
import "./RegisterForm.css";
import { HourglassIcon, MapPinIcon } from "./SvgIcons";

const CURRENCIES = ["INR (₹)", "USD ($)", "EUR (€)", "GBP (£)"];

function Register() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [detecting, setDetecting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    businessName: "",
    shippingAddress: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    currency: CURRENCIES[0],
  });

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      addToast("Geolocation is not supported by your browser.", "error");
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
            addToast("Unable to retrieve address from coordinates.", "error");
          }
        } catch (err) {
          console.error("Reverse geocoding error:", err);
          addToast("Failed to retrieve location address details.", "error");
        } finally {
          setDetecting(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        addToast("Location access denied or unavailable.", "error");
        setDetecting(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await registerUser(formData);
      console.log(res);
      addToast("User Registered Successfully. Redirecting to login...", "success");
      navigate("/login");
    } catch (err) {
      console.log(err.response?.data || err.message);
      addToast("Registration Failed: " + (err.response?.data?.message || err.message), "error");
    }
  };

  return (
    <div className="register-page-wrapper">
      <div className="register-card">
        <h2 className="register-title">Create Veltrix Account</h2>
        <p className="register-subtitle">Join the premium merchant marketplace</p>

        <form onSubmit={handleSubmit} className="register-form">
          
          <h3 className="register-section-title">Credentials</h3>
          <div className="form-grid-two">
            <div className="form-input-group">
              <label htmlFor="r_name">Full Name</label>
              <input
                id="r_name"
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-input-group">
              <label htmlFor="r_email">Email Address</label>
              <input
                id="r_email"
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-input-group">
              <label htmlFor="r_password">Password</label>
              <input
                id="r_password"
                type="password"
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-input-group">
              <label htmlFor="r_phone">Phone Number</label>
              <input
                id="r_phone"
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <h3 className="register-section-title margin-top-20">Merchant & Shipping Info</h3>
          
          <button
            type="button"
            onClick={handleDetectLocation}
            className="detect-location-btn animate-pulse"
            disabled={detecting}
          >
            {detecting ? (
              <>
                <HourglassIcon size={16} className="spin-icon" style={{ marginRight: "6px" }} /> Auto-Detecting Location...
              </>
            ) : (
              <>
                <MapPinIcon size={16} style={{ marginRight: "6px" }} /> Auto-Detect Current Location
              </>
            )}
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
            </div>

            <div className="form-input-group">
              <label htmlFor="r_currency">Preferred Currency</label>
              <select
                id="r_currency"
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                className="register-select"
                required
              >
                {CURRENCIES.map(curr => (
                  <option key={curr} value={curr}>{curr}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-input-group margin-top-10">
            <label htmlFor="r_address">Street Address</label>
            <input
              id="r_address"
              type="text"
              name="shippingAddress"
              placeholder="Enter shipping street address"
              value={formData.shippingAddress}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-grid-three margin-top-10">
            <div className="form-input-group">
              <label htmlFor="r_city">City</label>
              <input
                id="r_city"
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-input-group">
              <label htmlFor="r_state">State / Region</label>
              <input
                id="r_state"
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-input-group">
              <label htmlFor="r_zip">Zip / Postal Code</label>
              <input
                id="r_zip"
                type="text"
                name="zipCode"
                placeholder="Zip"
                value={formData.zipCode}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-input-group margin-top-10">
            <label htmlFor="r_country">Country</label>
            <input
              id="r_country"
              type="text"
              name="country"
              placeholder="Country"
              value={formData.country}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="register-submit-btn">
            Create Account
          </button>

          <p className="login-link-text">
            Already have an account?
            <Link to="/login" className="login-link">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
