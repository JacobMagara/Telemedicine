import React, { useState } from "react";
import Navbar from "../../components/patient/Navbar";
import Sidebar from "../../components/patient/Sidebar";
import PatientCard from "../../components/PatientCard";
import "../../index.css";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  
  return (
    <div className="dashboard-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="dashboard-main">
        <Navbar />
        <div className="dashboard-content">
          {/* Welcome Banner */}
          <div className="welcome-banner">
            <div className="welcome-text">
              <h1>Welcome back, Sarah!</h1>
              <p>Here's your health overview for today, August 24, 2023</p>
            </div>
            <div className="welcome-actions">
              <button className="btn-primary">
                <i className="fas fa-video"></i> Start Consultation
              </button>
              <button className="btn-secondary">
                <i className="fas fa-calendar-plus"></i> Book Appointment
              </button>
            </div>
          </div>
          
          {/* Stats Overview */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon" style={{background: "linear-gradient(135deg, #4285F4 0%, #5c6bc0 100%)"}}>
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="stat-info">
                <h3>5</h3>
                <p>Upcoming Appointments</p>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon" style={{background: "linear-gradient(135deg, #34A853 0%, #4CAF50 100%)"}}>
                <i className="fas fa-heartbeat"></i>
              </div>
              <div className="stat-info">
                <h3>122/80</h3>
                <p>Last Blood Pressure</p>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon" style={{background: "linear-gradient(135deg, #FBBC05 0%, #FF9800 100%)"}}>
                <i className="fas fa-pills"></i>
              </div>
              <div className="stat-info">
                <h3>3</h3>
                <p>Active Medications</p>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon" style={{background: "linear-gradient(135deg, #EA4335 0%, #F44336 100%)"}}>
                <i className="fas fa-file-medical"></i>
              </div>
              <div className="stat-info">
                <h3>12</h3>
                <p>Medical Records</p>
              </div>
            </div>
          </div>
          
          {/* Main Dashboard Grid */}
          <div className="dashboard-grid">
            <PatientCard 
              title="Appointments" 
              description="5 upcoming" 
              footer="Next: Today, 3:00 PM" 
              icon="calendar-check"
              color="#4285F4"
              action="View All"
            />
            <PatientCard 
              title="Health Records" 
              description="12 total" 
              footer="Updated: Aug 20" 
              icon="file-medical"
              color="#34A853"
              action="View All"
            />
            <PatientCard 
              title="Prescriptions" 
              description="3 active" 
              footer="Last: Aug 19" 
              icon="pills"
              color="#FBBC05"
              action="Renew"
            />
            <PatientCard 
              title="Doctors" 
              description="4 available" 
              footer="Your PCP: Dr. Smith" 
              icon="user-md"
              color="#EA4335"
              action="Contact"
            />
            <PatientCard 
              title="Lab Results" 
              description="2 new" 
              footer="Last test: Aug 18" 
              icon="flask"
              color="#9C27B0"
              action="View"
            />
            <PatientCard 
              title="Messages" 
              description="3 unread" 
              footer="From: Dr. Johnson" 
              icon="comments"
              color="#00BCD4"
              action="Reply"
            />
          </div>
          
          {/* Recent Activities Section */}
          <div className="dashboard-section">
            <h2>Recent Activities</h2>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon" style={{background: "#4285F4"}}>
                  <i className="fas fa-video"></i>
                </div>
                <div className="activity-details">
                  <h3>Video Consultation</h3>
                  <p>Dr. Smith - Cardiology</p>
                  <span className="activity-time">Today, 10:30 AM</span>
                </div>
                <div className="activity-status completed">Completed</div>
              </div>
              <div className="activity-item">
                <div className="activity-icon" style={{background: "#34A853"}}>
                  <i className="fas fa-prescription"></i>
                </div>
                <div className="activity-details">
                  <h3>Prescription Renewed</h3>
                  <p>Medication: Lipitor 20mg</p>
                  <span className="activity-time">Yesterday, 2:15 PM</span>
                </div>
                <div className="activity-status completed">Completed</div>
              </div>
              <div className="activity-item">
                <div className="activity-icon" style={{background: "#9C27B0"}}>
                  <i className="fas fa-file-medical"></i>
                </div>
                <div className="activity-details">
                  <h3>Lab Results Added</h3>
                  <p>Blood Test - Cholesterol Panel</p>
                  <span className="activity-time">Aug 22, 9:45 AM</span>
                </div>
                <div className="activity-status new">New</div>
              </div>
              <div className="activity-item">
                <div className="activity-icon" style={{background: "#FBBC05"}}>
                  <i className="fas fa-calendar-plus"></i>
                </div>
                <div className="activity-details">
                  <h3>Appointment Scheduled</h3>
                  <p>Dr. Wilson - Dermatology</p>
                  <span className="activity-time">Aug 21, 4:30 PM</span>
                </div>
                <div className="activity-status upcoming">Upcoming</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;