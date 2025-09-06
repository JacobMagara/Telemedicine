import React, { useState } from "react";
// import { FileText, Calendar, Stethoscope } from "lucide-react";
import "../../index.css";

const MedicalRecords = ({ 
  patient, 
  records, 
//   onAddRecord, 
//   onEditRecord, 
//   onDeleteRecord,
  onPrintRecords,
  onShareRecords 
}) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [isAddingRecord, setIsAddingRecord] = useState(false);

  // Filter records by type for the tabs
  const filteredRecords = {
    all: records,
    consultations: records.filter(record => record.type === "consultation"),
    prescriptions: records.filter(record => record.type === "prescription"),
    labresults: records.filter(record => record.type === "labresult"),
    imaging: records.filter(record => record.type === "imaging"),
    procedures: records.filter(record => record.type === "procedure")
  };

  const recordTypes = {
    consultation: { label: "Consultation", icon: "fas fa-stethoscope", color: "#4285F4" },
    prescription: { label: "Prescription", icon: "fas fa-pills", color: "#34A853" },
    labresult: { label: "Lab Result", icon: "fas fa-flask", color: "#FBBC05" },
    imaging: { label: "Imaging", icon: "fas fa-x-ray", color: "#9C27B0" },
    procedure: { label: "Procedure", icon: "fas fa-procedures", color: "#EA4335" }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const RecordCard = ({ record }) => (
    <div 
      className="record-card"
      onClick={() => setSelectedRecord(record)}
    >
      <div className="record-header">
        <div className="record-type" style={{ backgroundColor: recordTypes[record.type].color }}>
          <i className={recordTypes[record.type].icon}></i>
          <span>{recordTypes[record.type].label}</span>
        </div>
        <span className="record-date">{formatDate(record.date)}</span>
      </div>
      
      <div className="record-content">
        <h4>{record.title}</h4>
        <p>{record.description}</p>
        
        {record.type === "consultation" && (
          <div className="record-details">
            <span><strong>Diagnosis:</strong> {record.diagnosis}</span>
            <span><strong>Notes:</strong> {record.notes.substring(0, 100)}...</span>
          </div>
        )}
        
        {record.type === "prescription" && (
          <div className="record-details">
            <span><strong>Medication:</strong> {record.medication}</span>
            <span><strong>Dosage:</strong> {record.dosage}</span>
            <span><strong>Duration:</strong> {record.duration}</span>
          </div>
        )}
        
        {record.type === "labresult" && (
          <div className="record-details">
            <span><strong>Test:</strong> {record.test}</span>
            <span><strong>Result:</strong> {record.result}</span>
            <span><strong>Status:</strong> 
              <span className={`status-badge ${record.status}`}>
                {record.status}
              </span>
            </span>
          </div>
        )}
      </div>
      
      <div className="record-footer">
        <span className="record-provider">Dr. {record.provider}</span>
        <div className="record-actions">
          <button className="btn-action" title="View details">
            <i className="fas fa-eye"></i>
          </button>
          <button className="btn-action" title="Download">
            <i className="fas fa-download"></i>
          </button>
        </div>
      </div>
    </div>
  );

  const RecordDetailModal = ({ record, onClose }) => (
    <div className="modal-overlay">
      <div className="modal-content record-detail-modal">
        <div className="modal-header">
          <h3>
            <i className={recordTypes[record.type].icon}></i>
            {recordTypes[record.type].label} Record
          </h3>
          <button className="close-modal" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="modal-body">
          <div className="record-detail-header">
            <h4>{record.title}</h4>
            <span className="record-date">{formatDate(record.date)}</span>
          </div>
          
          <div className="record-detail-content">
            {record.type === "consultation" && (
              <>
                <div className="detail-section">
                  <h5>Diagnosis</h5>
                  <p>{record.diagnosis}</p>
                </div>
                
                <div className="detail-section">
                  <h5>Notes</h5>
                  <p>{record.notes}</p>
                </div>
                
                <div className="detail-section">
                  <h5>Treatment Plan</h5>
                  <p>{record.treatmentPlan}</p>
                </div>
                
                {record.followUp && (
                  <div className="detail-section">
                    <h5>Follow-up</h5>
                    <p>{record.followUp}</p>
                  </div>
                )}
              </>
            )}
            
            {record.type === "prescription" && (
              <>
                <div className="detail-grid">
                  <div className="detail-item">
                    <h5>Medication</h5>
                    <p>{record.medication}</p>
                  </div>
                  
                  <div className="detail-item">
                    <h5>Dosage</h5>
                    <p>{record.dosage}</p>
                  </div>
                  
                  <div className="detail-item">
                    <h5>Frequency</h5>
                    <p>{record.frequency}</p>
                  </div>
                  
                  <div className="detail-item">
                    <h5>Duration</h5>
                    <p>{record.duration}</p>
                  </div>
                </div>
                
                <div className="detail-section">
                  <h5>Instructions</h5>
                  <p>{record.instructions}</p>
                </div>
                
                {record.refills && (
                  <div className="detail-item">
                    <h5>Refills</h5>
                    <p>{record.refills}</p>
                  </div>
                )}
              </>
            )}
            
            {record.type === "labresult" && (
              <>
                <div className="detail-grid">
                  <div className="detail-item">
                    <h5>Test</h5>
                    <p>{record.test}</p>
                  </div>
                  
                  <div className="detail-item">
                    <h5>Result</h5>
                    <p>{record.result}</p>
                  </div>
                  
                  <div className="detail-item">
                    <h5>Status</h5>
                    <span className={`status-badge ${record.status}`}>
                      {record.status}
                    </span>
                  </div>
                  
                  <div className="detail-item">
                    <h5>Reference Range</h5>
                    <p>{record.referenceRange}</p>
                  </div>
                </div>
                
                <div className="detail-section">
                  <h5>Notes</h5>
                  <p>{record.notes}</p>
                </div>
                
                {record.attachments && record.attachments.length > 0 && (
                  <div className="detail-section">
                    <h5>Attachments</h5>
                    <div className="attachments-list">
                      {record.attachments.map((attachment, index) => (
                        <div key={index} className="attachment-item">
                          <i className="fas fa-file-pdf"></i>
                          <span>{attachment.name}</span>
                          <button className="btn-download">
                            <i className="fas fa-download"></i>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
          
          <div className="record-detail-footer">
            <div className="provider-info">
              <span>Provided by: <strong>Dr. {record.provider}</strong></span>
              <span>Specialty: <strong>{record.providerSpecialty}</strong></span>
            </div>
            
            <div className="action-buttons">
              <button className="btn-secondary">
                <i className="fas fa-print"></i> Print
              </button>
              <button className="btn-primary">
                <i className="fas fa-download"></i> Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="medical-records-provider">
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
              <span>{calculateAge(patient.dob)} years • {patient.gender}</span>
              <span>DOB: {formatDate(patient.dob)}</span>
              <span>Patient ID: {patient.id}</span>
            </div>
            
            <div className="patient-health-info">
              <span>Blood Type: <strong>{patient.bloodType}</strong></span>
              <span>Allergies: <strong>{patient.allergies.join(", ") || "None known"}</strong></span>
              <span>Conditions: <strong>{patient.conditions.join(", ")}</strong></span>
            </div>
          </div>
        </div>
        
        <div className="header-actions">
          <button className="btn-primary" onClick={() => setIsAddingRecord(true)}>
            <i className="fas fa-plus"></i> Add Record
          </button>
          <button className="btn-secondary" onClick={onPrintRecords}>
            <i className="fas fa-print"></i> Print All
          </button>
          <button className="btn-secondary" onClick={onShareRecords}>
            <i className="fas fa-share"></i> Share
          </button>
        </div>
      </div>
      
      {/* Records Navigation */}
      <div className="records-navigation">
        <div className="records-tabs">
          <button 
            className={`tab-button ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <i className="fas fa-chart-pie"></i> Overview
          </button>
          <button 
            className={`tab-button ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            <i className="fas fa-file-medical"></i> All Records
          </button>
          <button 
            className={`tab-button ${activeTab === "consultations" ? "active" : ""}`}
            onClick={() => setActiveTab("consultations")}
          >
            <i className="fas fa-stethoscope"></i> Consultations
          </button>
          <button 
            className={`tab-button ${activeTab === "prescriptions" ? "active" : ""}`}
            onClick={() => setActiveTab("prescriptions")}
          >
            <i className="fas fa-pills"></i> Prescriptions
          </button>
          <button 
            className={`tab-button ${activeTab === "labresults" ? "active" : ""}`}
            onClick={() => setActiveTab("labresults")}
          >
            <i className="fas fa-flask"></i> Lab Results
          </button>
          <button 
            className={`tab-button ${activeTab === "imaging" ? "active" : ""}`}
            onClick={() => setActiveTab("imaging")}
          >
            <i className="fas fa-x-ray"></i> Imaging
          </button>
        </div>
        
        <div className="records-filter">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search records..." />
          </div>
          
          <select className="filter-select">
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>
      
      {/* Records Content */}
      <div className="records-content">
        {activeTab === "overview" ? (
          <div className="overview-tab">
            <div className="overview-stats">
              <div className="stat-card">
                <div className="stat-icon" style={{ background: "#4285F4" }}>
                  <i className="fas fa-stethoscope"></i>
                </div>
                <div className="stat-info">
                  <h3>{filteredRecords.consultations.length}</h3>
                  <p>Consultations</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: "#34A853" }}>
                  <i className="fas fa-pills"></i>
                </div>
                <div className="stat-info">
                  <h3>{filteredRecords.prescriptions.length}</h3>
                  <p>Prescriptions</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: "#FBBC05" }}>
                  <i className="fas fa-flask"></i>
                </div>
                <div className="stat-info">
                  <h3>{filteredRecords.labresults.length}</h3>
                  <p>Lab Results</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: "#9C27B0" }}>
                  <i className="fas fa-x-ray"></i>
                </div>
                <div className="stat-info">
                  <h3>{filteredRecords.imaging.length}</h3>
                  <p>Imaging Studies</p>
                </div>
              </div>
            </div>
            
            <div className="recent-records">
              <h3>Recent Records</h3>
              <div className="records-list">
                {records.slice(0, 5).map(record => (
                  <RecordCard key={record.id} record={record} />
                ))}
              </div>
            </div>
            
            <div className="health-timeline">
              <h3>Health Timeline</h3>
              <div className="timeline">
                {records.map(record => (
                  <div key={record.id} className="timeline-item">
                    <div className="timeline-marker" style={{ background: recordTypes[record.type].color }}>
                      <i className={recordTypes[record.type].icon}></i>
                    </div>
                    <div className="timeline-content">
                      <h4>{record.title}</h4>
                      <p>{record.description}</p>
                      <span className="timeline-date">{formatDate(record.date)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="records-tab">
            <div className="records-header">
              <h3>
                {activeTab === "all" ? "All Medical Records" : 
                 `${recordTypes[activeTab].label} Records`} 
                <span className="records-count">({filteredRecords[activeTab].length})</span>
              </h3>
              
              <div className="view-toggle">
                <button className="view-btn active" title="Grid view">
                  <i className="fas fa-th-large"></i>
                </button>
                <button className="view-btn" title="List view">
                  <i className="fas fa-list"></i>
                </button>
              </div>
            </div>
            
            {filteredRecords[activeTab].length > 0 ? (
              <div className="records-grid">
                {filteredRecords[activeTab].map(record => (
                  <RecordCard key={record.id} record={record} />
                ))}
              </div>
            ) : (
              <div className="empty-records">
                <i className="fas fa-file-medical-alt"></i>
                <h4>No records found</h4>
                <p>There are no {activeTab === "all" ? "medical" : recordTypes[activeTab].label.toLowerCase()} records for this patient.</p>
                <button className="btn-primary" onClick={() => setIsAddingRecord(true)}>
                  <i className="fas fa-plus"></i> Add Record
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Record Detail Modal */}
      {selectedRecord && (
        <RecordDetailModal 
          record={selectedRecord} 
          onClose={() => setSelectedRecord(null)} 
        />
      )}
      
      {/* Add Record Modal (simplified) */}
      {isAddingRecord && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Add New Medical Record</h3>
              <button className="close-modal" onClick={() => setIsAddingRecord(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body">
              <p>Record creation form would appear here...</p>
            </div>
            
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setIsAddingRecord(false)}>
                Cancel
              </button>
              <button className="btn-primary">
                Save Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Default props with sample data
MedicalRecords.defaultProps = {
  patient: {
    id: "PAT-12345",
    name: "Sarah Johnson",
    image: "",
    dob: "1978-05-15",
    gender: "Female",
    bloodType: "A+",
    allergies: ["Penicillin", "Shellfish"],
    conditions: ["Hypertension", "Type 2 Diabetes", "High Cholesterol"]
  },
  records: [
    {
      id: 1,
      type: "consultation",
      title: "Follow-up Consultation",
      description: "Routine follow-up for hypertension management",
      date: "2023-10-15",
      diagnosis: "Essential (primary) hypertension",
      notes: "Patient reports consistent medication use. Blood pressure well controlled. No new symptoms reported.",
      treatmentPlan: "Continue current medication regimen. Monitor BP twice weekly. Follow up in 3 months.",
      followUp: "2024-01-15",
      provider: "Smith",
      providerSpecialty: "Cardiology"
    },
    {
      id: 2,
      type: "prescription",
      title: "Medication Prescription",
      description: "Lisinopril 10mg daily",
  date: "2023-10-15",
  medication: "Lisinopril",
  dosage: "10mg",
  frequency: "Once daily",
  duration: "90 days",
  instructions: "Take one tablet by mouth each morning. May cause dizziness initially.",
  refills: "2",
  provider: "Smith",
  providerSpecialty: "Cardiology"
},
{
  id: 3,
  type: "labresult",
  title: "Blood Test Results",
  description: "Complete Blood Count and Metabolic Panel",
  date: "2023-10-10",
  test: "Comprehensive Metabolic Panel",
  result: "Within normal limits",
  status: "normal",
  referenceRange: "See attached report",
  notes: "All values within normal range. Cholesterol slightly elevated but improved from previous test.",
  attachments: [
    { name: "CMP_Results_Oct2023.pdf", type: "pdf" },
    { name: "Cholesterol_Report_Oct2023.pdf", type: "pdf" }
  ],
  provider: "LabCorp",
  providerSpecialty: "Pathology"
},
{
  id: 4,
  type: "consultation",
  title: "Initial Diabetes Consultation",
  description: "New patient consultation for diabetes management",
  date: "2023-08-20",
  diagnosis: "Type 2 Diabetes Mellitus",
  notes: "Newly diagnosed patient. Education provided on glucose monitoring, diet, and exercise. Patient motivated to make lifestyle changes.",
  treatmentPlan: "Begin Metformin 500mg daily. Monitor fasting glucose. Follow up in 1 month.",
  provider: "Smith",
  providerSpecialty: "Endocrinology"
},
{
  id: 5,
  type: "prescription",
  title: "Metformin Prescription",
  description: "Metformin 500mg daily",
  date: "2023-08-20",
  medication: "Metformin",
  dosage: "500mg",
  frequency: "Once daily with evening meal",
  duration: "30 days",
  instructions: "Take with food to minimize gastrointestinal side effects.",
  refills: "0",
  provider: "Smith",
  providerSpecialty: "Endocrinology"
},
{
  id: 6,
  type: "imaging",
  title: "Chest X-Ray",
  description: "Routine chest radiograph",
  date: "2023-07-05",
  test: "Chest X-Ray (PA and Lateral)",
  result: "No acute cardiopulmonary findings",
  status: "normal",
  notes: "Heart size normal. Lungs clear. No evidence of pneumonia or other acute disease.",
  attachments: [
    { name: "Chest_XRay_July2023.pdf", type: "pdf" },
    { name: "Radiology_Report_July2023.pdf", type: "pdf" }
  ],
  provider: "Imaging Center",
  providerSpecialty: "Radiology"
},
{
  id: 7,
  type: "procedure",
  title: "ECG Procedure",
  description: "Routine electrocardiogram",
  date: "2023-06-12",
  procedure: "12-Lead Electrocardiogram",
  result: "Normal sinus rhythm",
  status: "normal",
  notes: "Normal ECG. No evidence of arrhythmia or ischemic changes.",
  provider: "Smith",
  providerSpecialty: "Cardiology"
}
],
onAddRecord: () => console.log('Add record'),
onEditRecord: (recordId) => console.log('Edit record:', recordId),
onDeleteRecord: (recordId) => console.log('Delete record:', recordId),
onPrintRecords: () => console.log('Print records'),
onShareRecords: () => console.log('Share records')
};

export default MedicalRecords;