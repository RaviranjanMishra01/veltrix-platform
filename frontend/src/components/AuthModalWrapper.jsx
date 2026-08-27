import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AuthModalWrapper.css";

export default function AuthModalWrapper({ children }) {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate("/");
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="auth-modal-backdrop" onClick={handleClose}>
      <div className="auth-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Floating Top-Right Close Button */}
        <button
          type="button"
          className="auth-modal-close-btn"
          onClick={handleClose}
          title="Close"
        >
          ✕
        </button>

        {children}
      </div>
    </div>
  );
}
