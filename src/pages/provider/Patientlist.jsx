import React, { useState } from "react";
import "../../index.css";

const PatientList = ({ 
  patients, 
  onSelectPatient, 
  onMessagePatient, 
  onViewRecords, 
  onStartConsultation,
  viewMode = "list"
}) => {
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  // Filter patients based on selected status and search query
  const filteredPatients = patients.filter(patient => {
    const matchesStatus = selectedStatus === "all" || patient.status === selectedStatus;
    const matchesSearch = searchQuery === "" || 
                         patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.phone.includes(searchQuery);
    
    return matchesStatus && matchesSearch;
  });

  // Sort patients
  const sortedPatients = [...filteredPatients].sort((a, b) => {
    let aValue, bValue;
    
    switch(sortBy) {
      case "lastAppointment":
        aValue = new Date(a.lastAppointment);
        bValue = new Date(b.lastAppointment);
        break;
      case "nextAppointment":
        aValue = new Date(a.nextAppointment);
        bValue = new Date(b.nextAppointment);
        break;
      case "age":
        aValue = a.age;
        bValue = b.age;
        break;
      default:
        aValue = a.name;
        bValue = b.name;
    }
    
    if (sortOrder === "asc") {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Status counts for the filter tabs
  const statusCounts = {
    all: patients.length,
    active: patients.filter(p => p.status === "active").length,
    new: patients.filter(p => p.status === "new").length,
    followup: patients.filter(p => p.status === "followup").length,
    inactive: patients.filter(p => p.status === "inactive").length,
  };

  const statusLabels = {
    active: "Active",
    new: "New",
    followup: "Follow-up",
    inactive: "Inactive",
  };

  const statusColors = {
    active: "#34A853",
    new: "#4285F4",
    followup: "#FBBC05",
    inactive: "#EA4335",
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

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const getSortIcon = (column) => {
    if (sortBy !== column) return "fas fa-sort";
    return sortOrder === "asc" ? "fas fa-sort-up" : "fas fa-sort-down";
  };

  const handleMessagePatient = (patient, e) => {
    e.stopPropagation();
    onMessagePatient && onMessagePatient(patient);
  };

  const handleViewRecords = (patient, e) => {
    e.stopPropagation();
    onViewRecords && onViewRecords(patient);
  };

  const handleStartConsultation = (patient, e) => {
    e.stopPropagation();
    onStartConsultation && onStartConsultation(patient);
  };

  return (
    <div className="patient-list-provider">
      {/* Header with filters and search */}
      <div className="patient-header">
        <h2>Patients</h2>
        
        <div className="header-controls">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input 
              type="text" 
              placeholder="Search patients by name, email, or phone..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="view-toggle">
            <button 
              className={viewMode === "list" ? "active" : ""}
              onClick={() => setViewMode("list")}
            >
              <i className="fas fa-list"></i> List
            </button>
            <button 
              className={viewMode === "grid" ? "active" : ""}
              onClick={() => setViewMode("grid")}
            >
              <i className="fas fa-th-large"></i> Grid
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
              {status === "all" ? "All Patients" : statusLabels[status]}
            </span>
            <span className="filter-count">{count}</span>
          </button>
        ))}
      </div>

      {/* Patient list header with sorting */}
      <div className="patient-list-header">
        <div 
          className={`header-cell name ${sortBy === "name" ? "sorted" : ""}`}
          onClick={() => handleSort("name")}
        >
          <span>Patient Name</span>
          <i className={getSortIcon("name")}></i>
        </div>
        <div 
          className={`header-cell age ${sortBy === "age" ? "sorted" : ""}`}
          onClick={() => handleSort("age")}
        >
          <span>Age</span>
          <i className={getSortIcon("age")}></i>
        </div>
        <div 
          className={`header-cell last-appointment ${sortBy === "lastAppointment" ? "sorted" : ""}`}
          onClick={() => handleSort("lastAppointment")}
        >
          <span>Last Visit</span>
          <i className={getSortIcon("lastAppointment")}></i>
        </div>
        <div 
          className={`header-cell next-appointment ${sortBy === "nextAppointment" ? "sorted" : ""}`}
          onClick={() => handleSort("nextAppointment")}
        >
          <span>Next Appointment</span>
          <i className={getSortIcon("nextAppointment")}></i>
        </div>
        <div className="header-cell actions">
          <span>Actions</span>
        </div>
      </div>

      {/* Patients list */}
      <div className="patients-container">
        {sortedPatients.length > 0 ? (
          sortedPatients.map(patient => (
            <div 
              key={patient.id} 
              className={`patient-item ${patient.status}`}
              onClick={() => onSelectPatient && onSelectPatient(patient)}
            >
              <div className="patient-info">
                <div className="patient-avatar">
                  {patient.image ? (
                    <img src={patient.image} alt={patient.name} />
                  ) : (
                    <span>{patient.name.charAt(0)}</span>
                  )}
                  {patient.isOnline && <span className="online-indicator"></span>}
                </div>
                
                <div className="patient-details">
                  <h4>{patient.name}</h4>
                  <p>{patient.email}</p>
                  <p>{patient.phone}</p>
                </div>
              </div>
              
              <div className="patient-age">
                <span>{patient.age} years</span>
                <span className="gender">{patient.gender}</span>
              </div>
              
              <div className="patient-appointment">
                <div className="last-appointment">
                  <span className="label">Last Visit:</span>
                  <span className="date">{new Date(patient.lastAppointment).toLocaleDateString()}</span>
                </div>
                <div className="next-appointment">
                  <span className="label">Next Appointment:</span>
                  <span className="date">
                    {patient.nextAppointment ? 
                      new Date(patient.nextAppointment).toLocaleDateString() : 
                      "Not scheduled"
                    }
                  </span>
                </div>
              </div>
              
              <div className="patient-status">
                {getStatusBadge(patient.status)}
                {patient.conditions && (
                  <div className="patient-conditions">
                    {patient.conditions.slice(0, 2).map((condition, index) => (
                      <span key={index} className="condition-tag">{condition}</span>
                    ))}
                    {patient.conditions.length > 2 && (
                      <span className="more-conditions">+{patient.conditions.length - 2} more</span>
                    )}
                  </div>
                )}
              </div>
              
              <div className="patient-actions">
                <button 
                  className="btn-message"
                  onClick={(e) => handleMessagePatient(patient, e)}
                  title="Message patient"
                >
                  <i className="fas fa-comment-medical"></i>
                </button>
                
                <button 
                  className="btn-records"
                  onClick={(e) => handleViewRecords(patient, e)}
                  title="View medical records"
                >
                  <i className="fas fa-file-medical"></i>
                </button>
                
                {patient.nextAppointment && (
                  <button 
                    className="btn-start"
                    onClick={(e) => handleStartConsultation(patient, e)}
                    title="Start consultation"
                  >
                    <i className="fas fa-video"></i>
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <i className="fas fa-user-injured"></i>
            <h3>No patients found</h3>
            <p>There are no patients matching your current filters.</p>
          </div>
        )}
      </div>

      {/* Patient list footer with pagination */}
      <div className="patient-list-footer">
        <div className="pagination-info">
          Showing {sortedPatients.length} of {patients.length} patients
        </div>
        
        <div className="pagination-controls">
          <button className="pagination-btn" disabled>
            <i className="fas fa-chevron-left"></i>
          </button>
          <span className="pagination-page">Page 1 of 1</span>
          <button className="pagination-btn" disabled>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

// Default props with sample data
PatientList.defaultProps = {
  patients: [
    {
      id: 1,
      name: "Sarah Johnson",
      image: "",
      email: "sarah.johnson@example.com",
      phone: "+1 (555) 123-4567",
      age: 45,
      gender: "Female",
      status: "active",
      lastAppointment: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
      nextAppointment: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days from now
      conditions: ["Hypertension", "Type 2 Diabetes", "High Cholesterol"],
      isOnline: true
    },
    {
      id: 2,
      name: "Michael Brown",
      image: "",
      email: "michael.brown@example.com",
      phone: "+1 (555) 234-5678",
      age: 52,
      gender: "Male",
      status: "new",
      lastAppointment: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      nextAppointment: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString(), // 28 days from now
      conditions: ["Type 2 Diabetes", "Obesity"],
      isOnline: false
    },
    {
      id: 3,
      name: "Emily Davis",
      image: "",
      email: "emily.davis@example.com",
      phone: "+1 (555) 345-6789",
      age: 32,
      gender: "Female",
      status: "followup",
      lastAppointment: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      nextAppointment: null,
      conditions: ["Migraine", "Anxiety"],
      isOnline: true
    },
    {
      id: 4,
      name: "Robert Wilson",
      image: "",
      email: "robert.wilson@example.com",
      phone: "+1 (555) 456-7890",
      age: 68,
      gender: "Male",
      status: "active",
      lastAppointment: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(), // 21 days ago
      nextAppointment: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
      conditions: ["Arthritis", "Hypertension", "Osteoporosis"],
      isOnline: false
    },
    {
      id: 5,
      name: "Jennifer Lee",
      image: "",
      email: "jennifer.lee@example.com",
      phone: "+1 (555) 567-8901",
      age: 41,
      gender: "Female",
      status: "inactive",
      lastAppointment: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString(), // 180 days ago
      nextAppointment: null,
      conditions: ["Back Pain", "Sciatica"],
      isOnline: true
    }
  ],
  onSelectPatient: (patient) => console.log('Selected patient:', patient),
  onMessagePatient: (patient) => console.log('Message patient:', patient),
  onViewRecords: (patient) => console.log('View records:', patient),
  onStartConsultation: (patient) => console.log('Start consultation:', patient),
};

export default PatientList;