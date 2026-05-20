import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getDashboard, logoutUser  , UserPrivateProducts  } from "../APIS/authApi";
import "./Dashboard.css";
import  UploadProductForm  from "./UploadProduct";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await UserPrivateProducts();
        setProducts(response.products);
        console.log("user private  Products data:", response);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getDashboard();
        console.log("Dashboard data:", response);
        setUser(response.user);
      } catch (err) {
        console.error("Auth failed:", err);
        setError("Session expired. Please login again.");
        // Redirect to login after 2 seconds
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <p>Redirecting to login...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>Welcome back! 🎉</h2>
          <p>You have successfully logged in to your account.</p>
        </div>

        <div className="profile-card">
          <h3>Your Profile Information</h3>
          <div className="profile-info">
            <div className="info-row">
              <strong>Email:</strong>
              <span>{user?.email}</span>
            </div>
            <div className="info-row">
              <strong>User ID:</strong>
              <span>{user?._id}</span>
            </div>
            {user?.name && (
              <div className="info-row">
                <strong>Name:</strong>
                <span>{user.name}</span>
              </div>
            )}
          </div>
        </div>

        <div className="stats-card">
          <h3>Quick Stats</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-value">1</span>
              <span className="stat-label">Active Session</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">✓</span>
              <span className="stat-label">Authenticated</span>
            </div>
          </div>
        </div>
        
        {
          /* Future features like recent activity, product management, etc. can be added here */
          
        }

        <UploadProductForm />
      </div>
    </div>
  );
}

export default Dashboard;
