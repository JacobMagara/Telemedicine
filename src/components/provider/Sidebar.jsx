import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../index.css"

const ProviderSidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const menuItems = [
    { path: "/provider/Providerdashboard", icon: "fas fa-chart-line", label: "Dashboard" },
    { path: "/provider/Appointmentlist", icon: "fas fa-calendar-check", label: "Appointment List" },
    { path: "/provider/Patientlist", icon: "fas fa-user-injured", label: "Patient List" },
    { path: "/provider/Providermessages", icon: "fas fa-comment-medical", label: "Messages", badge: 3 },
    { path: "/provider/Medicalrecords", icon: "fas fa-file-medical", label: "Medical Records" },
    { path: "/provider/Prescription", icon: "fas fa-pills", label: "Prescriptions" },
    { path: "/provider/Availability", icon: "fas fa-user-clock", label: "Availability" },
    // { path: "/provider/earnings", icon: "fas fa-dollar-sign", label: "Earnings" },
  ];

  const handleLogout = () => {
    logout();
    setShowLogoutConfirm(false);
  };

  return (
    <>
      <aside className="sidebar provider-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <i className="fas fa-heartbeat"></i>
          </div>
          <h2 className="sidebar-title">Provider Portal</h2>
        </div>

        <div className="user-profile">
          <div className="user-avatar">
            {user?.name?.charAt(0) || 'D'}
          </div>
          <div className="user-info">
            <h3>Dr. {user?.name || 'Smith'}</h3>
            <p>Cardiologist</p>
            <span className="user-status available">Available</span>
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
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="quick-actions">
            <h4>Quick Actions</h4>
            <button className="quick-action-btn">
              <i className="fas fa-video"></i>
              <span>Start Consultation</span>
            </button>
            <button className="quick-action-btn">
              <i className="fas fa-file-prescription"></i>
              <span>Write Prescription</span>
            </button>
          </div>
          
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
              <p>Are you sure you want to logout from the provider portal?</p>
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

export default ProviderSidebar;