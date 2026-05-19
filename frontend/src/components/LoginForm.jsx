import { useState } from "react";
import "./LoginForm.css";

function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Login Successful");
  };

  return (
    <div className="login-form">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        {/* Email */}
        <div>
          <label>Email:</label>

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div>
          <label>Password:</label>

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Button */}
        <button type="submit">Login</button>

        {/* Register Link */}
        <p className="register-link-text">
          Don't have an account?
          <a href="/register" className="register-link">
            Register
          </a>
        </p>
      </form>
    </div>
  );
}

export default LoginForm;