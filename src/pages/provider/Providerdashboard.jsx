import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/provider/Navbar";
import Sidebar from "../../components/provider/Sidebar";
import ProviderCard from "../../components/ProviderCard";
import AppointmentList from "../../pages/provider/Appointmentlist";
import PatientList from "../../pages/provider/Patientlist";
import "../../index.css";

const ProviderDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
//   const [selectedDate, setSelectedDate] = useState(new Date());

  // Sample data for the dashboard
  const statsData = [
    { title: "Today's Appointments", value: 8, icon: "fas fa-calendar-check", change: +2, color: "#4285F4" },
    { title: "Patients Waiting", value: 3, icon: "fas fa-user-clock", change: -1, color: "#FBBC05" },
    { title: "Completed Today", value: 5, icon: "fas fa-check-circle", change: +3, color: "#34A853" },
    { title: "Monthly Earnings", value: "$3,240", icon: "fas fa-dollar-sign", change: +12, color: "#9C27B0" }
  ];

  const upcomingAppointments = [
    { id: 1, patient: "Sarah Johnson", time: "9:30 AM", type: "Follow-up", duration: "30 min", status: "confirmed" },
    { id: 2, patient: "Michael Brown", time: "10:15 AM", type: "New Patient", duration: "45 min", status: "confirmed" },
    { id: 3, patient: "Emily Davis", time: "11:00 AM", type: "Consultation", duration: "30 min", status: "confirmed" },
    { id: 4, patient: "Robert Wilson", time: "1:30 PM", type: "Follow-up", duration: "30 min", status: "confirmed" },
    { id: 5, patient: "Jennifer Lee", time: "2:45 PM", type: "Consultation", duration: "45 min", status: "confirmed" }
  ];

  const recentPatients = [
    { id: 1, name: "Sarah Johnson", lastVisit: "Today", condition: "Hypertension", avatarColor: "#4285F4" },
    { id: 2, name: "Michael Brown", lastVisit: "Yesterday", condition: "Diabetes", avatarColor: "#34A853" },
    { id: 3, name: "Emily Davis", lastVisit: "2 days ago", condition: "Migraine", avatarColor: "#FBBC05" },
    { id: 4, name: "Robert Wilson", lastVisit: "3 days ago", condition: "Arthritis", avatarColor: "#EA4335" }
  ];

  return (
    <div className="provider-dashboard">
      <Sidebar />
      <div className="provider-main">
        <Navbar />
        <div className="provider-content">
          {/* Header Section */}
          <div className="dashboard-header">
            <div className="header-content">
              <h1>Good morning, Dr. {user?.name?.split(' ')[0] || 'Smith'}</h1>
              {/* <p>Here's your schedule for {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p> */}
            </div>
            <div className="header-actions">
              <button className="btn-primary">
                <i className="fas fa-video"></i> Start Consultation
              </button>
              <button className="btn-secondary">
                <i className="fas fa-plus"></i> New Appointment
              </button>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="stats-grid">
            {statsData.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon" style={{ background: stat.color }}>
                  <i className={stat.icon}></i>
                </div>
                <div className="stat-info">
                  <h3>{stat.value}</h3>
                  <p>{stat.title}</p>
                </div>
                <div className={`stat-change ${stat.change >= 0 ? 'positive' : 'negative'}`}>
                  <i className={`fas ${stat.change >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'}`}></i>
                  <span>{Math.abs(stat.change)}%</span>
                </div>
              </div>
            ))}
          </div>

          {/* Dashboard Tabs */}
          <div className="dashboard-tabs">
            <button 
              className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <i className="fas fa-chart-pie"></i> Overview
            </button>
            <button 
              className={`tab-button ${activeTab === 'appointments' ? 'active' : ''}`}
              onClick={() => setActiveTab('appointments')}
            >
              <i className="fas fa-calendar-alt"></i> Appointments
            </button>
            <button 
              className={`tab-button ${activeTab === 'patients' ? 'active' : ''}`}
              onClick={() => setActiveTab('patients')}
            >
              <i className="fas fa-user-injured"></i> Patients
            </button>
            <button 
              className={`tab-button ${activeTab === 'messages' ? 'active' : ''}`}
              onClick={() => setActiveTab('messages')}
            >
              <i className="fas fa-comments"></i> Messages
            </button>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'overview' && (
              <div className="overview-content">
                <div className="appointments-section">
                  <h2>Today's Appointments</h2>
                  <div className="appointments-list">
                    {upcomingAppointments.map(appointment => (
                      <div key={appointment.id} className="appointment-card">
                        <div className="appointment-time">
                          <span>{appointment.time}</span>
                        </div>
                        <div className="appointment-info">
                          <h3>{appointment.patient}</h3>
                          <p>{appointment.type} · {appointment.duration}</p>
                        </div>
                        <div className="appointment-actions">
                          <button className="btn-start">Start</button>
                          <button className="btn-reschedule">Reschedule</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="patients-section">
                  <h2>Recent Patients</h2>
                  <div className="patients-list">
                    {recentPatients.map(patient => (
                      <div key={patient.id} className="patient-card">
                        <div className="patient-avatar" style={{ backgroundColor: patient.avatarColor }}>
                          {patient.name.charAt(0)}
                        </div>
                        <div className="patient-info">
                          <h3>{patient.name}</h3>
                          <p>Last visit: {patient.lastVisit}</p>
                          <span className="patient-condition">{patient.condition}</span>
                        </div>
                        <button className="btn-view">View</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appointments' && (
              <div className="appointments-content">
                <h2>Appointment Schedule</h2>
                <AppointmentList />
              </div>
            )}

            {activeTab === 'patients' && (
              <div className="patients-content">
                <h2>Patient Records</h2>
                <PatientList />
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="messages-content">
                <h2>Messages</h2>
                <div className="empty-state">
                  <i className="fas fa-comments"></i>
                  <h3>No new messages</h3>
                  <p>Your messages will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboard;