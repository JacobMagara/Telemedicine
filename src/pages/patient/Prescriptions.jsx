import React, { useState } from "react";
import Navbar from "../../components/patient/Navbar";
import Sidebar from "../../components/patient/Sidebar";
import "../../index.css";

const Prescriptions = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  
  // Sample prescription data
  const prescriptions = [
    {
      id: 1,
      date: "2025-07-15",
      doctor: "Dr. Emily Smith",
      specialty: "Cardiology",
      medication: "Amoxicillin",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "7 days",
      status: "active",
      refills: 2,
      instructions: "Take with food. Complete the full course even if you feel better.",
      pharmacy: "CVS Pharmacy #1234"
    },
    {
      id: 2,
      date: "2025-06-18",
      doctor: "Dr. Michael Johnson",
      specialty: "Primary Care",
      medication: "Vitamin D3",
      dosage: "1000 IU",
      frequency: "Once daily",
      duration: "90 days",
      status: "active",
      refills: 5,
      instructions: "Take with breakfast.",
      pharmacy: "Walgreens #5678"
    },
    {
      id: 3,
      date: "2025-08-10",
      doctor: "Dr. Sarah Williams",
      specialty: "Dermatology",
      medication: "Tretinoin Cream",
      dosage: "0.05%",
      frequency: "Apply nightly",
      duration: "30 days",
      status: "active",
      refills: 1,
      instructions: "Apply a thin layer to clean, dry face before bedtime.",
      pharmacy: "CVS Pharmacy #1234"
    },
    {
      id: 4,
      date: "2025-05-22",
      doctor: "Dr. Robert Brown",
      specialty: "Orthopedics",
      medication: "Ibuprofen",
      dosage: "400mg",
      frequency: "Every 6 hours as needed",
      duration: "30 days",
      status: "completed",
      refills: 0,
      instructions: "Take with food or milk if stomach upset occurs.",
      pharmacy: "Walgreens #5678"
    },
    {
      id: 5,
      date: "2025-04-15",
      doctor: "Dr. Jennifer Lee",
      specialty: "Neurology",
      medication: "Sumatriptan",
      dosage: "50mg",
      frequency: "As needed for migraine",
      duration: "30 days",
      status: "expired",
      refills: 0,
      instructions: "Take at first sign of migraine. Do not exceed 200mg in 24 hours.",
      pharmacy: "CVS Pharmacy #1234"
    }
  ];

  const filteredPrescriptions = activeFilter === "all" 
    ? prescriptions 
    : prescriptions.filter(pres => pres.status === activeFilter);

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'active': return 'status-active';
      case 'completed': return 'status-completed';
      case 'expired': return 'status-expired';
      default: return '';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'active': return 'fas fa-check-circle';
      case 'completed': return 'fas fa-check-double';
      case 'expired': return 'fas fa-exclamation-circle';
      default: return '';
    }
  };

  const handleRefillRequest = (prescription) => {
    alert(`Requesting refill for ${prescription.medication}`);
  };

  const handleViewDetails = (prescription) => {
    setSelectedPrescription(prescription);
  };

  const handleCloseDetails = () => {
    setSelectedPrescription(null);
  };

  return (
    <div className="prescriptions-container">
      <Sidebar />
      <div className="prescriptions-main">
        <Navbar />
        <div className="prescriptions-content">
          <div className="prescriptions-header">
            <h1>My Prescriptions</h1>
            <button className="btn-new-prescription">
              <i className="fas fa-file-prescription"></i>
              Request New Prescription
            </button>
          </div>

          <div className="prescriptions-filters">
            <button 
              className={activeFilter === "all" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveFilter("all")}
            >
              All Prescriptions
            </button>
            <button 
              className={activeFilter === "active" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveFilter("active")}
            >
              Active
            </button>
            <button 
              className={activeFilter === "completed" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveFilter("completed")}
            >
              Completed
            </button>
            <button 
              className={activeFilter === "expired" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveFilter("expired")}
            >
              Expired
            </button>
          </div>

          <div className="prescriptions-list">
            {filteredPrescriptions.length > 0 ? (
              filteredPrescriptions.map(prescription => (
                <div key={prescription.id} className="prescription-card">
                  <div className="prescription-icon">
                    <i className="fas fa-pills"></i>
                  </div>
                  
                  <div className="prescription-info">
                    <div className="prescription-details">
                      <h3>{prescription.medication}</h3>
                      <p className="dosage">{prescription.dosage}</p>
                      <div className="prescription-meta">
                        <span className="meta-item">
                          <i className="fas fa-user-md"></i>
                          {prescription.doctor} • {prescription.specialty}
                        </span>
                        <span className="meta-item">
                          <i className="fas fa-calendar"></i>
                          Prescribed: {formatDate(prescription.date)}
                        </span>
                        <span className="meta-item">
                          <i className="fas fa-clock"></i>
                          {prescription.frequency} • {prescription.duration}
                        </span>
                        <span className="meta-item">
                          <i className="fas fa-sync-alt"></i>
                          Refills: {prescription.refills} remaining
                        </span>
                        <span className="meta-item">
                          <i className="fas fa-clinic-medical"></i>
                          {prescription.pharmacy}
                        </span>
                      </div>
                    </div>
                    
                    <div className="prescription-actions">
                      <span className={`status-badge ${getStatusClass(prescription.status)}`}>
                        <i className={getStatusIcon(prescription.status)}></i>
                        {prescription.status.charAt(0).toUpperCase() + prescription.status.slice(1)}
                      </span>
                      
                      {prescription.status === 'active' && prescription.refills > 0 && (
                        <button 
                          className="btn-refill"
                          onClick={() => handleRefillRequest(prescription)}
                        >
                          <i className="fas fa-sync-alt"></i> Request Refill
                        </button>
                      )}
                      
                      <button 
                        className="btn-view-details"
                        onClick={() => handleViewDetails(prescription)}
                      >
                        <i className="fas fa-info-circle"></i> Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-prescriptions">
                <i className="fas fa-prescription-bottle-alt"></i>
                <h3>No prescriptions found</h3>
                <p>You don't have any {activeFilter !== "all" ? activeFilter : ""} prescriptions.</p>
                <button className="btn-request">Request a Prescription</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Prescription Detail Modal */}
      {selectedPrescription && (
        <div className="prescription-modal">
          <div className="prescription-modal-content">
            <div className="modal-header">
              <h2>Prescription Details</h2>
              <button className="close-modal" onClick={handleCloseDetails}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body">
              <div className="detail-section">
                <h3>{selectedPrescription.medication}</h3>
                <p className="detail-dosage">{selectedPrescription.dosage}</p>
              </div>
              
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Prescribing Doctor</span>
                  <span className="detail-value">{selectedPrescription.doctor} ({selectedPrescription.specialty})</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Date Prescribed</span>
                  <span className="detail-value">{formatDate(selectedPrescription.date)}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Dosage Instructions</span>
                  <span className="detail-value">{selectedPrescription.frequency} for {selectedPrescription.duration}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Refills Remaining</span>
                  <span className="detail-value">{selectedPrescription.refills}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Pharmacy</span>
                  <span className="detail-value">{selectedPrescription.pharmacy}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Status</span>
                  <span className={`detail-value status-badge ${getStatusClass(selectedPrescription.status)}`}>
                    <i className={getStatusIcon(selectedPrescription.status)}></i>
                    {selectedPrescription.status.charAt(0).toUpperCase() + selectedPrescription.status.slice(1)}
                  </span>
                </div>
              </div>
              
              <div className="detail-section">
                <h4>Additional Instructions</h4>
                <p className="instructions">{selectedPrescription.instructions}</p>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="btn-print">
                <i className="fas fa-print"></i> Print
              </button>
              <button className="btn-close" onClick={handleCloseDetails}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Prescriptions;