import React, { useState } from "react";
import "../../index.css";

const AppointmentList = ({ 
  appointments, 
  onSelectAppointment, 
  onStartConsultation, 
  onReschedule, 
  onCancel,
  viewMode = "day" 
}) => {
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");

  // Filter appointments based on selected status, date, and search query
  const filteredAppointments = appointments.filter(appointment => {
    const matchesStatus = selectedStatus === "all" || appointment.status === selectedStatus;
    const matchesDate = viewMode === "all" || 
                      new Date(appointment.date).toDateString() === selectedDate.toDateString();
    const matchesSearch = searchQuery === "" || 
                         appointment.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         appointment.reason.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesDate && matchesSearch;
  });

  // Group appointments by date for the list view
  const groupedAppointments = filteredAppointments.reduce((groups, appointment) => {
    const date = new Date(appointment.date).toDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(appointment);
    return groups;
  }, {});

  // Status counts for the filter tabs
  const statusCounts = {
    all: appointments.length,
    scheduled: appointments.filter(a => a.status === "scheduled").length,
    confirmed: appointments.filter(a => a.status === "confirmed").length,
    completed: appointments.filter(a => a.status === "completed").length,
    cancelled: appointments.filter(a => a.status === "cancelled").length,
  };

  const statusLabels = {
    scheduled: "Scheduled",
    confirmed: "Confirmed",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  const statusColors = {
    scheduled: "#FBBC05",
    confirmed: "#4285F4",
    completed: "#34A853",
    cancelled: "#EA4335",
  };

  const getStatusBadge = (status) => (
    <span 
      className="status-badge" 
      style={{ 
        backgroundColor: `${statusColors[status]}15`, 
        color: statusColors[status],
        border: `1px solid ${statusColors[status]}30`
      }}
    >
      {statusLabels[status]}
    </span>
  );

  const handleStartConsultation = (appointment, e) => {
    e.stopPropagation();
    onStartConsultation && onStartConsultation(appointment);
  };

  const handleReschedule = (appointment, e) => {
    e.stopPropagation();
    onReschedule && onReschedule(appointment);
  };

  const handleCancel = (appointment, e) => {
    e.stopPropagation();
    onCancel && onCancel(appointment);
  };

  return (
    <div className="appointment-list-provider">
      {/* Header with filters and search */}
      <div className="appointment-header">
        <h2>Appointments</h2>
        
        <div className="header-controls">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input 
              type="text" 
              placeholder="Search patients or reasons..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="view-toggle">
            <button 
              className={viewMode === "day" ? "active" : ""}
              onClick={() => setViewMode("day")}
            >
              Day
            </button>
            <button 
              className={viewMode === "week" ? "active" : ""}
              onClick={() => setViewMode("week")}
            >
              Week
            </button>
            <button 
              className={viewMode === "all" ? "active" : ""}
              onClick={() => setViewMode("all")}
            >
              All
            </button>
          </div>
        </div>
      </div>

      {/* Status filter tabs */}
      <div className="status-filters">
        {Object.entries(statusCounts).map(([status, count]) => (
          <button
            key={status}
            className={`status-filter ${selectedStatus === status ? "active" : ""}`}
            onClick={() => setSelectedStatus(status)}
          >
            <span className="filter-label">
              {status === "all" ? "All Appointments" : statusLabels[status]}
            </span>
            <span className="filter-count">{count}</span>
          </button>
        ))}
      </div>

      {/* Appointments list */}
      <div className="appointments-container">
        {Object.keys(groupedAppointments).length > 0 ? (
          Object.entries(groupedAppointments).map(([date, dateAppointments]) => (
            <div key={date} className="date-group">
              <h3 className="date-header">
                {new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </h3>
              
              {dateAppointments.map(appointment => (
                <div 
                  key={appointment.id} 
                  className={`appointment-item ${appointment.status}`}
                  onClick={() => onSelectAppointment && onSelectAppointment(appointment)}
                >
                  <div className="appointment-time">
                    <span className="time">{new Date(appointment.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span className="duration">{appointment.duration} min</span>
                  </div>
                  
                  <div className="appointment-info">
                    <div className="patient-info">
                      <div className="patient-avatar">
                        {appointment.patientImage ? (
                          <img src={appointment.patientImage} alt={appointment.patientName} />
                        ) : (
                          <span>{appointment.patientName.charAt(0)}</span>
                        )}
                        {appointment.isNewPatient && <span className="new-patient-badge">New</span>}
                      </div>
                      <div className="patient-details">
                        <h4>{appointment.patientName}</h4>
                        <p>{appointment.reason}</p>
                        <div className="patient-meta">
                          <span><i className="fas fa-phone"></i> {appointment.phone}</span>
                          <span><i className="fas fa-birthday-cake"></i> {appointment.age} years</span>
                          <span><i className="fas fa-venus-mars"></i> {appointment.gender}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="appointment-meta">
                      <div className="appointment-type">
                        <i className={`fas ${appointment.type === 'video' ? 'fa-video' : 'fa-phone'}`}></i>
                        {appointment.type === 'video' ? 'Video Consultation' : 'Phone Consultation'}
                      </div>
                      {getStatusBadge(appointment.status)}
                    </div>
                  </div>
                  
                  <div className="appointment-actions">
                    {appointment.status === 'confirmed' && (
                      <button 
                        className="btn-start"
                        onClick={(e) => handleStartConsultation(appointment, e)}
                      >
                        <i className="fas fa-video"></i> Start
                      </button>
                    )}
                    
                    {appointment.status === 'scheduled' && (
                      <>
                        <button 
                          className="btn-confirm"
                          onClick={(e) => handleReschedule(appointment, e)}
                        >
                          <i className="fas fa-calendar-check"></i> Confirm
                        </button>
                        <button 
                          className="btn-reschedule"
                          onClick={(e) => handleReschedule(appointment, e)}
                        >
                          <i className="fas fa-calendar-alt"></i> Reschedule
                        </button>
                      </>
                    )}
                    
                    {(appointment.status === 'scheduled' || appointment.status === 'confirmed') && (
                      <button 
                        className="btn-cancel"
                        onClick={(e) => handleCancel(appointment, e)}
                      >
                        <i className="fas fa-times"></i> Cancel
                      </button>
                    )}
                    
                    {appointment.status === 'completed' && (
                      <button className="btn-view">
                        <i className="fas fa-file-medical"></i> Notes
                      </button>
                    )}
                    
                    <button className="btn-message">
                      <i className="fas fa-comment-medical"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ))
        ) : (
          <div className="empty-state">
            <i className="fas fa-calendar-check"></i>
            <h3>No appointments found</h3>
            <p>There are no appointments matching your current filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Default props with sample data
AppointmentList.defaultProps = {
  appointments: [
    {
      id: 1,
      patientName: "Sarah Johnson",
      patientImage: "",
      reason: "Follow-up consultation for hypertension",
      date: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
      duration: 30,
      type: "video",
      status: "confirmed",
      phone: "+1 (555) 123-4567",
      age: 45,
      gender: "Female",
      isNewPatient: false
    },
    {
      id: 2,
      patientName: "Michael Brown",
      patientImage: "",
      reason: "Initial consultation for diabetes management",
      date: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours from now
      duration: 45,
      type: "video",
      status: "scheduled",
      phone: "+1 (555) 234-5678",
      age: 52,
      gender: "Male",
      isNewPatient: true
    },
    {
      id: 3,
      patientName: "Emily Davis",
      patientImage: "",
      reason: "Migraine treatment follow-up",
      date: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
      duration: 30,
      type: "phone",
      status: "completed",
      phone: "+1 (555) 345-6789",
      age: 32,
      gender: "Female",
      isNewPatient: false
    },
    {
      id: 4,
      patientName: "Robert Wilson",
      patientImage: "",
      reason: "Annual physical examination",
      date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      duration: 60,
      type: "video",
      status: "completed",
      phone: "+1 (555) 456-7890",
      age: 68,
      gender: "Male",
      isNewPatient: false
    },
    {
      id: 5,
      patientName: "Jennifer Lee",
      patientImage: "",
      reason: "Back pain consultation",
      date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 1 day from now
      duration: 45,
      type: "video",
      status: "scheduled",
      phone: "+1 (555) 567-8901",
      age: 41,
      gender: "Female",
      isNewPatient: true
    }
  ],
  onSelectAppointment: (appointment) => console.log('Selected appointment:', appointment),
  onStartConsultation: (appointment) => console.log('Start consultation:', appointment),
  onReschedule: (appointment) => console.log('Reschedule:', appointment),
  onCancel: (appointment) => console.log('Cancel:', appointment),
};

export default AppointmentList;