import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Bell, UserCircle, Menu } from "lucide-react";
import Button from "../Button";
import "../../index.css";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Sample notifications data
  const notifications = [
    { id: 1, message: "Your appointment with Dr. Smith is confirmed", time: "10 mins ago", read: false },
    { id: 2, message: "Your prescription is ready for review", time: "1 hour ago", read: false },
    { id: 3, message: "Payment received for your recent consultation", time: "2 days ago", read: true },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="navbar-brand">
          <i className="fas fa-heartbeat"></i> Telemedicine
        </h1>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <i className="fas fa-search"></i>
          <input type="text" placeholder="Search..." />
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

        <div className="navbar-user">
          <button 
            className="user-menu-btn"
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <div className="user-avatar-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <span className="user-name">{user?.name || 'User'}</span>
            <i className="fas fa-chevron-down"></i>
          </button>

          {showUserMenu && (
            <div className="user-menu-dropdown">
              <div className="user-menu-header">
                <div className="user-avatar-md">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="user-details">
                  <h3>{user?.name || 'User'}</h3>
                  <p>{user?.email || 'user@example.com'}</p>
                </div>
              </div>
              <div className="user-menu-items">
                <a href="/profile">
                  <i className="fas fa-user"></i>
                  <span>My Profile</span>
                </a>
                <a href="/settings">
                  <i className="fas fa-cog"></i>
                  <span>Settings</span>
                </a>
                <a href="/help">
                  <i className="fas fa-question-circle"></i>
                  <span>Help & Support</span>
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

export default Navbar;