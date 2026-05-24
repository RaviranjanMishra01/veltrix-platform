import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Header.css";


export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <Link to="/">Veltrix</Link>
      </div>

      {/* Navigation */}
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        {/* If User Logged In */}
        {user ? (
          <div className="profile-section">
            <Link to="/dashboard" className="profile-link">
              <div className="profile-img-wrapper">
                <img
                  src={user.avatar || "https://imgs.search.brave.com/besSVxoZwywh9xn1XLLGSE6mrtmR6P1izDJzoxg5bbc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE4/ODY2NTU3OC9waG90/by9zbWlsaW5nLXlv/dW5nLWJveS1vdXRk/b29ycy5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9UDluelJa/MWc1aDhSQk9SM3pL/QmN0V0Q1TUNxOUxk/WmNfbHJacUQyQVdE/az0"}
                  alt="profile"
                  className="profile-img"
                />
              </div>
              <span className="profile-name-text">{user.name}</span>
            </Link>
            <button onClick={logout} className="header-logout-btn">Logout</button>
          </div>
        ) : (
          <>
            <Link to="/login" className="header-login-btn">Login</Link>
            <Link to="/register" className="header-register-btn">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
