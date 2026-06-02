import React from "react";
import { CheckCircleIcon, AlertTriangleIcon, HeartIcon, InfoIcon, CloseIcon } from "./SvgIcons";
import "./Toast.css";

const ToastItem = ({ id, message, type, onClose }) => {
  const getIcon = () => {
    switch (type) {
      case "success":
        return <CheckCircleIcon size={20} className="toast-icon success" />;
      case "error":
      case "fail":
        return <AlertTriangleIcon size={20} className="toast-icon error" />;
      case "wishlist":
        return <HeartIcon size={20} filled={true} className="toast-icon wishlist" />;
      case "info":
      default:
        return <InfoIcon size={20} className="toast-icon info" />;
    }
  };

  return (
    <div className={`toast-item ${type}`} id={`toast-${id}`}>
      <div className="toast-left">
        {getIcon()}
        <span className="toast-message">{message}</span>
      </div>
      <button onClick={() => onClose(id)} className="toast-close-btn" aria-label="Close message">
        <CloseIcon size={16} />
      </button>
    </div>
  );
};

const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="toast-container-overlay">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={removeToast}
        />
      ))}
    </div>
  );
};

export default ToastContainer;
