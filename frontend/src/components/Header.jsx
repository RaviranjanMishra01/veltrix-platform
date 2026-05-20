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

        {/* If User NOT Logged In */}
        {user ? (
          <>
            {/* Profile */}
            <a href="/dashboard">
              <div className="profile-section">
                {/* Profile Image Wrapper */}
                <div className="profile-img-wrapper">
                  <img
                    // src={user.profilePic}
                    src="https://imgs.search.brave.com/besSVxoZwywh9xn1XLLGSE6mrtmR6P1izDJzoxg5bbc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE4/ODY2NTU3OC9waG90/by9zbWlsaW5nLXlv/dW5nLWJveS1vdXRk/b29ycy5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9UDluelJa/MWc1aDhSQk9SM3pL/QmN0V0Q1TUNxOUxk/WmNfbHJacUQyQVdE/az0"
                    alt="profile"
                    className="profile-img"
                  />
                </div>

                <span>{user.name}</span>

                <button onClick={logout}>Logout</button>
              </div>
            </a>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
