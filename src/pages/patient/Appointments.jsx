import React, { useState } from "react";
import Navbar from "../../components/patient/Navbar";
import Sidebar from "../../components/patient/Sidebar";
import "../../index.css";

const Appointments = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  // const [selectedAppointment, setSelectedAppointment] = useState(null);
  
  // Sample appointment data
  const appointments = [
    {
      id: 1,
      date: "2025-08-25",
      time: "10:30 AM",
      doctor: "Dr. Emily Smith",
      specialty: "Cardiology",
      status: "confirmed",
      type: "Video Consultation",
      duration: "30 mins",
      notes: "Follow-up on echocardiogram results"
    },
    {
      id: 2,
      date: "2025-08-28",
      time: "2:15 PM",
      doctor: "Dr. Michael Johnson",
      specialty: "Dermatology",
      status: "pending",
      type: "In-Person",
      duration: "45 mins",
      notes: "Annual skin check"
    },
    {
      id: 3,
      date: "2025-09-02",
      time: "9:00 AM",
      doctor: "Dr. Sarah Williams",
      specialty: "Primary Care",
      status: "confirmed",
      type: "Video Consultation",
      duration: "20 mins",
      notes: "Medication review"
    },
    {
      id: 4,
      date: "2025-08-20",
      time: "11:45 AM",
      doctor: "Dr. Robert Brown",
      specialty: "Orthopedics",
      status: "completed",
      type: "Video Consultation",
      duration: "40 mins",
      notes: "Discuss physical therapy progress"
    },
    {
      id: 5,
      date: "2025-09-05",
      time: "3:30 PM",
      doctor: "Dr. Jennifer Lee",
      specialty: "Neurology",
      status: "cancelled",
      type: "In-Person",
      duration: "60 mins",
      notes: "Migraine treatment options"
    }
  ];

  const filteredAppointments = activeFilter === "all" 
    ? appointments 
    : appointments.filter(app => app.status === activeFilter);

  const formatDate = (dateString) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'confirmed': return 'status-confirmed';
      case 'pending': return 'status-pending';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'confirmed': return 'fas fa-check-circle';
      case 'pending': return 'fas fa-clock';
      case 'completed': return 'fas fa-check-double';
      case 'cancelled': return 'fas fa-times-circle';
      default: return '';
    }
  };

  const handleJoinCall = (appointment) => {
    alert(`Joining call with ${appointment.doctor} at ${appointment.time}`);
  };

  const handleReschedule = (appointment) => {
    // setSelectedAppointment(appointment);
    alert(`Rescheduling appointment with ${appointment.doctor}`);
  };

  const handleCancel = (appointment) => {
    if (window.confirm(`Are you sure you want to cancel your appointment with ${appointment.doctor} on ${formatDate(appointment.date)}?`)) {
      alert(`Appointment with ${appointment.doctor} has been cancelled`);
    }
  };

  return (
    <div className="appointments-container">
      <Sidebar />
      <div className="appointments-main">
        <Navbar />
        <div className="appointments-content">
          <div className="appointments-header">
            <h1>My Appointments</h1>
            <button className="btn-new-appointment">
              <i className="fas fa-calendar-plus"></i>
              Schedule New Appointment
            </button>
          </div>

          <div className="appointments-filters">
            <button 
              className={activeFilter === "all" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveFilter("all")}
            >
              All Appointments
            </button>
            <button 
              className={activeFilter === "confirmed" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveFilter("confirmed")}
            >
              Confirmed
            </button>
            <button 
              className={activeFilter === "pending" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveFilter("pending")}
            >
              Pending
            </button>
            <button 
              className={activeFilter === "completed" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveFilter("completed")}
            >
              Completed
            </button>
            <button 
              className={activeFilter === "cancelled" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveFilter("cancelled")}
            >
              Cancelled
            </button>
          </div>

          <div className="appointments-list">
            {filteredAppointments.length > 0 ? (
              filteredAppointments.map(appointment => (
                <div key={appointment.id} className="appointment-card">
                  <div className="appointment-date">
                    <div className="date-display">
                      <span className="day">{new Date(appointment.date).getDate()}</span>
                      <span className="month">{new Date(appointment.date).toLocaleString('default', { month: 'short' })}</span>
                    </div>
                  </div>
                  
                  <div className="appointment-info">
                    <div className="appointment-details">
                      <h3>{appointment.doctor}</h3>
                      <p className="specialty">{appointment.specialty}</p>
                      <p className="appointment-time">
                        <i className="fas fa-clock"></i>
                        {appointment.time} • {appointment.duration} • {appointment.type}
                      </p>
                      <p className="appointment-notes">{appointment.notes}</p>
                    </div>
                    
                    <div className="appointment-actions">
                      <span className={`status-badge ${getStatusClass(appointment.status)}`}>
                        <i className={getStatusIcon(appointment.status)}></i>
                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                      </span>
                      
                      {appointment.status === 'confirmed' && (
                        <button 
                          className="btn-join-call"
                          onClick={() => handleJoinCall(appointment)}
                        >
                          <i className="fas fa-video"></i> Join Call
                        </button>
                      )}
                      
                      {appointment.status === 'pending' && (
                        <div className="action-buttons">
                          <button 
                            className="btn-reschedule"
                            onClick={() => handleReschedule(appointment)}
                          >
                            <i className="fas fa-calendar-alt"></i> Reschedule
                          </button>
                          <button 
                            className="btn-cancel"
                            onClick={() => handleCancel(appointment)}
                          >
                            <i className="fas fa-times"></i> Cancel
                          </button>
                        </div>
                      )}
                      
                      {appointment.status === 'completed' && (
                        <button className="btn-view-details">
                          <i className="fas fa-file-medical"></i> View Details
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-appointments">
                <i className="fas fa-calendar-times"></i>
                <h3>No appointments found</h3>
                <p>You don't have any {activeFilter !== "all" ? activeFilter : ""} appointments scheduled.</p>
                <button className="btn-schedule">Schedule an Appointment</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointments;