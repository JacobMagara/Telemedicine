import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../index.css";

const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const menuItems = [
    { path: "/dashboard", icon: "fas fa-home", label: "Dashboard" },
    { path: "/appointments", icon: "fas fa-calendar-check", label: "Appointments" },
    { path: "/book-appointment", icon: "fas fa-calendar-plus", label: "Book Appointment" },
    { path: "/records", icon: "fas fa-file-medical", label: "Medical Records" },
    { path: "/prescriptions", icon: "fas fa-pills", label: "Prescriptions" },
    { path: "/payments", icon: "fas fa-credit-card", label: "Payments" },
    { path: "/messages", icon: "fas fa-comments", label: "Messages" },
    { path: "/profile", icon: "fas fa-user", label: "Profile" },
  ];

  const handleLogout = () => {
    logout();
    setShowLogoutConfirm(false);
  };

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <i className="fas fa-heartbeat"></i>
          </div>
          <h2 className="sidebar-title">Patient Portal</h2>
        </div>

        <div className="user-profile">
          <div className="user-avatar">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="user-info">
            <h3>{user?.name || 'User'}</h3>
            <p>Patient ID: {user?.id ? `#${user.id}` : 'N/A'}</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link 
                  to={item.path} 
                  className={location.pathname === item.path ? "active" : ""}
                >
                  <i className={item.icon}></i>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button 
            className="logout-btn"
            onClick={() => setShowLogoutConfirm(true)}
          >
            <i className="fas fa-sign-out-alt"></i>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Confirm Logout</h3>
              <button 
                className="close-modal"
                onClick={() => setShowLogoutConfirm(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to logout?</p>
            </div>
            <div className="modal-footer">
              <button 
                className="btn-secondary"
                onClick={() => setShowLogoutConfirm(false)}
              >
                Cancel
              </button>
              <button 
                className="btn-primary"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;