import React, { useState } from "react";
import "../../index.css";

const Prescription = ({ 
  patient, 
  prescriptions, 
//   onIssuePrescription, 
  onRenewPrescription, 
  onCancelPrescription,
  onPrintPrescription
}) => {
  const [activeTab, setActiveTab] = useState("active");
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [isIssuingNew, setIsIssuingNew] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter prescriptions based on status and search query
  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesStatus = activeTab === "all" || prescription.status === activeTab;
    const matchesSearch = searchQuery === "" || 
                         prescription.medicationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         prescription.purpose.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  // Status counts for the filter tabs
  const statusCounts = {
    all: prescriptions.length,
    active: prescriptions.filter(p => p.status === "active").length,
    completed: prescriptions.filter(p => p.status === "completed").length,
    cancelled: prescriptions.filter(p => p.status === "cancelled").length,
  };

  const statusLabels = {
    active: "Active",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  const statusColors = {
    active: "#34A853",
    completed: "#4285F4",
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const calculateEndDate = (startDate, duration) => {
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(start.getDate() + duration);
    return end.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const isRefillable = (prescription) => {
    return prescription.status === "active" && prescription.refillsRemaining > 0;
  };

  const PrescriptionCard = ({ prescription }) => (
    <div className="prescription-card">
      <div className="prescription-header">
        <div className="medication-info">
          <h4>{prescription.medicationName}</h4>
          <span className="medication-strength">{prescription.strength}</span>
        </div>
        {getStatusBadge(prescription.status)}
      </div>
      
      <div className="prescription-details">
        <div className="detail-row">
          <span className="detail-label">Purpose:</span>
          <span className="detail-value">{prescription.purpose}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Dosage:</span>
          <span className="detail-value">{prescription.dosage}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Frequency:</span>
          <span className="detail-value">{prescription.frequency}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Duration:</span>
          <span className="detail-value">{prescription.duration} days</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Start Date:</span>
          <span className="detail-value">{formatDate(prescription.startDate)}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">End Date:</span>
          <span className="detail-value">{calculateEndDate(prescription.startDate, prescription.duration)}</span>
        </div>
        
        {prescription.refillsAllowed > 0 && (
          <div className="detail-row">
            <span className="detail-label">Refills:</span>
            <span className="detail-value">
              {prescription.refillsRemaining} of {prescription.refillsAllowed} remaining
            </span>
          </div>
        )}
        
        <div className="detail-row">
          <span className="detail-label">Instructions:</span>
          <span className="detail-value">{prescription.instructions}</span>
        </div>
      </div>
      
      <div className="prescription-footer">
        <span className="prescription-date">Prescribed on {formatDate(prescription.prescribedDate)} by Dr. {prescription.prescribingDoctor}</span>
        
        <div className="prescription-actions">
          {prescription.status === "active" && isRefillable(prescription) && (
            <button 
              className="btn-refill"
              onClick={() => onRenewPrescription && onRenewPrescription(prescription)}
            >
              <i className="fas fa-sync-alt"></i> Refill
            </button>
          )}
          
          {prescription.status === "active" && (
            <button 
              className="btn-cancel"
              onClick={() => onCancelPrescription && onCancelPrescription(prescription.id)}
            >
              <i className="fas fa-times"></i> Cancel
            </button>
          )}
          
          <button 
            className="btn-print"
            onClick={() => onPrintPrescription && onPrintPrescription(prescription)}
          >
            <i className="fas fa-print"></i> Print
          </button>
          
          <button 
            className="btn-view"
            onClick={() => setSelectedPrescription(prescription)}
          >
            <i className="fas fa-eye"></i> View
          </button>
        </div>
      </div>
    </div>
  );

  const NewPrescriptionForm = () => (
    <div className="modal-overlay">
      <div className="modal-content new-prescription-modal">
        <div className="modal-header">
          <h3>Issue New Prescription</h3>
          <button className="close-modal" onClick={() => setIsIssuingNew(false)}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="modal-body">
          <div className="form-section">
            <h4>Medication Information</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Medication Name *</label>
                <input type="text" placeholder="Enter medication name" />
              </div>
              
              <div className="form-group">
                <label>Strength *</label>
                <input type="text" placeholder="e.g., 500mg, 10mg/mL" />
              </div>
              
              <div className="form-group">
                <label>Purpose *</label>
                <input type="text" placeholder="Reason for prescription" />
              </div>
            </div>
          </div>
          
          <div className="form-section">
            <h4>Dosage Instructions</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Dosage *</label>
                <input type="text" placeholder="e.g., 1 tablet, 2 sprays" />
              </div>
              
              <div className="form-group">
                <label>Frequency *</label>
                <select>
                  <option value="">Select frequency</option>
                  <option value="once daily">Once daily</option>
                  <option value="twice daily">Twice daily</option>
                  <option value="three times daily">Three times daily</option>
                  <option value="four times daily">Four times daily</option>
                  <option value="as needed">As needed</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Duration (days) *</label>
                <input type="number" placeholder="e.g., 7, 30" min="1" />
              </div>
            </div>
          </div>
          
          <div className="form-section">
            <h4>Additional Information</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Refills Allowed</label>
                <input type="number" placeholder="0" min="0" max="11" />
              </div>
              
              <div className="form-group">
                <label>Pharmacy</label>
                <select>
                  <option value="">Select pharmacy</option>
                  <option value="default">Patient's preferred pharmacy</option>
                  <option value="cvx">CVS Pharmacy</option>
                  <option value="walgreens">Walgreens</option>
                  <option value="riteaid">Rite Aid</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            
            <div className="form-group full-width">
              <label>Special Instructions *</label>
              <textarea 
                placeholder="Enter instructions for the patient"
                rows="3"
              ></textarea>
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn-secondary" onClick={() => setIsIssuingNew(false)}>
            Cancel
          </button>
          <button className="btn-primary">
            Issue Prescription
          </button>
        </div>
      </div>
    </div>
  );

  const PrescriptionDetailModal = ({ prescription, onClose }) => (
    <div className="modal-overlay">
      <div className="modal-content prescription-detail-modal">
        <div className="modal-header">
          <h3>Prescription Details</h3>
          <button className="close-modal" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="modal-body">
          <div className="prescription-detail-header">
            <div className="medication-info">
              <h4>{prescription.medicationName}</h4>
              <span className="medication-strength">{prescription.strength}</span>
            </div>
            {getStatusBadge(prescription.status)}
          </div>
          
          <div className="detail-sections">
            <div className="detail-section">
              <h5>Prescription Information</h5>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Purpose:</span>
                  <span className="detail-value">{prescription.purpose}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Dosage:</span>
                  <span className="detail-value">{prescription.dosage}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Frequency:</span>
                  <span className="detail-value">{prescription.frequency}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Duration:</span>
                  <span className="detail-value">{prescription.duration} days</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Start Date:</span>
                  <span className="detail-value">{formatDate(prescription.startDate)}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">End Date:</span>
                  <span className="detail-value">{calculateEndDate(prescription.startDate, prescription.duration)}</span>
                </div>
                
                {prescription.refillsAllowed > 0 && (
                  <>
                    <div className="detail-item">
                      <span className="detail-label">Refills Allowed:</span>
                      <span className="detail-value">{prescription.refillsAllowed}</span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="detail-label">Refills Remaining:</span>
                      <span className="detail-value">{prescription.refillsRemaining}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
            
            <div className="detail-section">
              <h5>Instructions</h5>
              <p>{prescription.instructions}</p>
            </div>
            
            <div className="detail-section">
              <h5>Additional Information</h5>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Prescribed By:</span>
                  <span className="detail-value">Dr. {prescription.prescribingDoctor}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Prescribed Date:</span>
                  <span className="detail-value">{formatDate(prescription.prescribedDate)}</span>
                </div>
                
                {prescription.pharmacy && (
                  <div className="detail-item">
                    <span className="detail-label">Pharmacy:</span>
                    <span className="detail-value">{prescription.pharmacy}</span>
                  </div>
                )}
                
                {prescription.lastFilled && (
                  <div className="detail-item">
                    <span className="detail-label">Last Filled:</span>
                    <span className="detail-value">{formatDate(prescription.lastFilled)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn-primary">
            <i className="fas fa-print"></i> Print
          </button>
          
          {prescription.status === "active" && isRefillable(prescription) && (
            <button className="btn-refill">
              <i className="fas fa-sync-alt"></i> Process Refill
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="prescription-provider">
      {/* Patient Header */}
      <div className="patient-header">
        <div className="patient-info">
          <div className="patient-avatar">
            {patient.image ? (
              <img src={patient.image} alt={patient.name} />
            ) : (
              <span>{patient.name.charAt(0)}</span>
            )}
          </div>
          
          <div className="patient-details">
            <h2>{patient.name}</h2>
            <div className="patient-meta">
              <span>{patient.age} years • {patient.gender}</span>
              <span>Patient ID: {patient.id}</span>
            </div>
            
            <div className="patient-health-info">
              <span>Allergies: <strong>{patient.allergies.join(", ") || "None documented"}</strong></span>
              <span>Conditions: <strong>{patient.conditions.join(", ")}</strong></span>
            </div>
          </div>
        </div>
        
        <div className="header-actions">
          <button className="btn-primary" onClick={() => setIsIssuingNew(true)}>
            <i className="fas fa-prescription"></i> New Prescription
          </button>
        </div>
      </div>
      
      {/* Prescription Navigation */}
      <div className="prescription-navigation">
        <div className="prescription-tabs">
          <button 
            className={`tab-button ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            <i className="fas fa-list"></i> All Prescriptions
            <span className="tab-count">{statusCounts.all}</span>
          </button>
          <button 
            className={`tab-button ${activeTab === "active" ? "active" : ""}`}
            onClick={() => setActiveTab("active")}
          >
            <i className="fas fa-check-circle"></i> Active
            <span className="tab-count">{statusCounts.active}</span>
          </button>
          <button 
            className={`tab-button ${activeTab === "completed" ? "active" : ""}`}
            onClick={() => setActiveTab("completed")}
          >
            <i className="fas fa-history"></i> Completed
            <span className="tab-count">{statusCounts.completed}</span>
          </button>
          <button 
            className={`tab-button ${activeTab === "cancelled" ? "active" : ""}`}
            onClick={() => setActiveTab("cancelled")}
          >
            <i className="fas fa-times-circle"></i> Cancelled
            <span className="tab-count">{statusCounts.cancelled}</span>
          </button>
        </div>
        
        <div className="prescription-filter">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input 
              type="text" 
              placeholder="Search medications..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      {/* Prescription Content */}
      <div className="prescription-content">
        {filteredPrescriptions.length > 0 ? (
          <div className="prescriptions-grid">
            {filteredPrescriptions.map(prescription => (
              <PrescriptionCard 
                key={prescription.id} 
                prescription={prescription} 
              />
            ))}
          </div>
        ) : (
          <div className="empty-prescriptions">
            <i className="fas fa-prescription"></i>
            <h3>No prescriptions found</h3>
            <p>There are no prescriptions matching your current filters.</p>
            <button className="btn-primary" onClick={() => setIsIssuingNew(true)}>
              <i className="fas fa-plus"></i> Issue New Prescription
            </button>
          </div>
        )}
      </div>
      
      {/* New Prescription Modal */}
      {isIssuingNew && <NewPrescriptionForm />}
      
      {/* Prescription Detail Modal */}
      {selectedPrescription && (
        <PrescriptionDetailModal 
          prescription={selectedPrescription} 
          onClose={() => setSelectedPrescription(null)} 
        />
      )}
    </div>
  );
};

// Default props with sample data
Prescription.defaultProps = {
  patient: {
    id: "PAT-12345",
    name: "Sarah Johnson",
    image: "",
    age: 45,
    gender: "Female",
    allergies: ["Penicillin", "Shellfish"],
    conditions: ["Hypertension", "Type 2 Diabetes"]
  },
  prescriptions: [
    {
      id: 1,
      medicationName: "Lisinopril",
      strength: "10mg",
      purpose: "Hypertension",
      dosage: "1 tablet",
      frequency: "Once daily",
      duration: 90,
      instructions: "Take one tablet by mouth each morning. May cause dizziness initially.",
      startDate: "2023-10-15",
      prescribedDate: "2023-10-15",
      status: "active",
      refillsAllowed: 2,
      refillsRemaining: 1,
      prescribingDoctor: "Smith",
      pharmacy: "CVS Pharmacy"
    },
    {
      id: 2,
      medicationName: "Metformin",
      strength: "500mg",
      purpose: "Type 2 Diabetes",
      dosage: "1 tablet",
      frequency: "Twice daily with meals",
      duration: 30,
      instructions: "Take with food to minimize stomach upset. Monitor blood sugar regularly.",
      startDate: "2023-08-20",
      prescribedDate: "2023-08-20",
      status: "active",
      refillsAllowed: 3,
      refillsRemaining: 0,
      prescribingDoctor: "Smith",
      pharmacy: "Walgreens",
      lastFilled: "2023-11-01"
    },
    {
      id: 3,
      medicationName: "Atorvastatin",
      strength: "20mg",
      purpose: "High Cholesterol",
      dosage: "1 tablet",
      frequency: "Once daily at bedtime",
      duration: 30,
      instructions: "Take at bedtime. Report any muscle pain or weakness.",
      startDate: "2023-09-10",
      prescribedDate: "2023-09-10",
      status: "completed",
      refillsAllowed: 0,
      refillsRemaining: 0,
      prescribingDoctor: "Smith",
      pharmacy: "CVS Pharmacy"
    },
    {
      id: 4,
      medicationName: "Amoxicillin",
      strength: "500mg",
      purpose: "Sinus Infection",
      dosage: "1 tablet",
      frequency: "Three times daily",
      duration: 10,
      instructions: "Take until finished. May cause stomach upset.",
      startDate: "2023-07-05",
      prescribedDate: "2023-07-05",
      status: "completed",
      refillsAllowed: 0,
      refillsRemaining: 0,
      prescribingDoctor: "Smith",
      pharmacy: "Rite Aid"
    },
    {
      id: 5,
      medicationName: "Ibuprofen",
      strength: "800mg",
      purpose: "Pain Management",
      dosage: "1 tablet",
      frequency: "Every 8 hours as needed",
      duration: 7,
      instructions: "Take with food. Do not exceed 3 tablets in 24 hours.",
      startDate: "2023-06-15",
      prescribedDate: "2023-06-15",
      status: "cancelled",
      refillsAllowed: 0,
      refillsRemaining: 0,
      prescribingDoctor: "Smith",
      pharmacy: "CVS Pharmacy",
      cancellationReason: "Patient reported allergy reaction"
    }
  ],
  onIssuePrescription: () => console.log('Issue new prescription'),
  onRenewPrescription: (prescription) => console.log('Renew prescription:', prescription),
  onCancelPrescription: (prescriptionId) => console.log('Cancel prescription:', prescriptionId),
  onPrintPrescription: (prescription) => console.log('Print prescription:', prescription)
};

export default Prescription;