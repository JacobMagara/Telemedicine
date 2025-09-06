import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Button from "../Button";

const ProviderNavbar = () => {
  const { user, logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Sample notifications data
  const notifications = [
    { id: 1, message: "New appointment request from Sarah Johnson", time: "10 mins ago", read: false },
    { id: 2, message: "Patient Michael Brown completed intake forms", time: "1 hour ago", read: false },
    { id: 3, message: "Your next appointment starts in 15 minutes", time: "2 hours ago", read: true },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="navbar provider-navbar">
      <div className="navbar-left">
        <h1 className="navbar-brand">
          <i className="fas fa-stethoscope"></i> Telemedicine
        </h1>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <i className="fas fa-search"></i>
          <input type="text" placeholder="Search patients, appointments..." />
        </div>

        <div className="navbar-notifications">
          <button 
            className="notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <i className="fas fa-bell"></i>
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </button>

          {showNotifications && (
            <div className="notifications-dropdown">
              <div className="notifications-header">
                <h3>Notifications</h3>
                <span className="mark-all-read">Mark all as read</span>
              </div>
              <div className="notifications-list">
                {notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                  >
                    <p>{notification.message}</p>
                    <span className="notification-time">{notification.time}</span>
                  </div>
                ))}
              </div>
              <div className="notifications-footer">
                <a href="#">View all notifications</a>
              </div>
            </div>
          )}
        </div>

        <div className="availability-status">
          <div className="status-indicator available"></div>
          <span>Available</span>
        </div>

        <div className="navbar-user">
          <button 
            className="user-menu-btn"
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <div className="user-avatar-sm">
              {user?.name?.charAt(0) || 'D'}
            </div>
            <span className="user-name">Dr. {user?.name?.split(' ')[0] || 'Smith'}</span>
            <i className="fas fa-chevron-down"></i>
          </button>

          {showUserMenu && (
            <div className="user-menu-dropdown">
              <div className="user-menu-header">
                <div className="user-avatar-md">
                  {user?.name?.charAt(0) || 'D'}
                </div>
                <div className="user-details">
                  <h3>Dr. {user?.name || 'Smith'}</h3>
                  <p>{user?.email || 'doctor@example.com'}</p>
                  <span className="user-role">Healthcare Provider</span>
                </div>
              </div>
              <div className="user-menu-items">
                <a href="/provider/profile">
                  <i className="fas fa-user-md"></i>
                  <span>My Profile</span>
                </a>
                <a href="/provider/schedule">
                  <i className="fas fa-calendar-alt"></i>
                  <span>Schedule Settings</span>
                </a>
                <a href="/provider/availability">
                  <i className="fas fa-user-clock"></i>
                  <span>Availability</span>
                </a>
                <a href="/provider/earnings">
                  <i className="fas fa-chart-line"></i>
                  <span>Earnings Report</span>
                </a>
                <a href="/provider/settings">
                  <i className="fas fa-cog"></i>
                  <span>Settings</span>
                </a>
              </div>
              <div className="user-menu-footer">
                <Button 
                  variant="danger" 
                  size="small" 
                  onClick={logout}
                  icon={<i className="fas fa-sign-out-alt"></i>}
                  className="w-full justify-center"
                >
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default ProviderNavbar;