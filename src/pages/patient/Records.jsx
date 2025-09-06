import React, { useState } from "react";
import Navbar from "../../components/patient/Navbar";
import Sidebar from "../../components/patient/Sidebar";
import "../../index.css";

const Records = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  // const [selectedRecord, setSelectedRecord] = useState(null);
  
  // Sample medical records data
  const medicalRecords = [
    {
      id: 1,
      date: "2025-07-12",
      type: "X-Ray",
      category: "imaging",
      doctor: "Dr. Emily Smith",
      specialty: "Radiology",
      notes: "Chest X-ray shows clear lung fields, no active disease",
      status: "completed",
      file: "xray_report_071225.pdf",
      preview: "https://example.com/xray-preview"
    },
    {
      id: 2,
      date: "2025-06-02",
      type: "Blood Test",
      category: "lab",
      doctor: "Dr. Michael Johnson",
      specialty: "Pathology",
      notes: "Complete blood count shows low Vitamin D levels, recommend supplementation",
      status: "completed",
      file: "blood_test_060225.pdf",
      preview: "https://example.com/bloodtest-preview"
    },
    {
      id: 3,
      date: "2025-08-15",
      type: "MRI Scan",
      category: "imaging",
      doctor: "Dr. Sarah Williams",
      specialty: "Radiology",
      notes: "Brain MRI shows no abnormalities, all structures within normal limits",
      status: "completed",
      file: "mri_report_081525.pdf",
      preview: "https://example.com/mri-preview"
    },
    {
      id: 4,
      date: "2025-08-10",
      type: "Urinalysis",
      category: "lab",
      doctor: "Dr. Robert Brown",
      specialty: "Pathology",
      notes: "Normal results, no signs of infection or other abnormalities",
      status: "completed",
      file: "urinalysis_081025.pdf",
      preview: "https://example.com/urinalysis-preview"
    },
    {
      id: 5,
      date: "2025-07-28",
      type: "ECG",
      category: "diagnostics",
      doctor: "Dr. Jennifer Lee",
      specialty: "Cardiology",
      notes: "Normal sinus rhythm, no signs of arrhythmia or other cardiac issues",
      status: "completed",
      file: "ecg_report_072825.pdf",
      preview: "https://example.com/ecg-preview"
    },
    {
      id: 6,
      date: "2025-08-20",
      type: "Physical Examination",
      category: "general",
      doctor: "Dr. James Wilson",
      specialty: "Primary Care",
      notes: "Annual physical exam, patient in good health with normal vitals",
      status: "completed",
      file: "physical_exam_082025.pdf",
      preview: "https://example.com/physical-preview"
    }
  ];

  const filteredRecords = activeCategory === "all" 
    ? medicalRecords 
    : medicalRecords.filter(record => record.category === activeCategory);

  const formatDate = (dateString) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'imaging': return 'fas fa-x-ray';
      case 'lab': return 'fas fa-vial';
      case 'diagnostics': return 'fas fa-heartbeat';
      case 'general': return 'fas fa-stethoscope';
      default: return 'fas fa-file-medical';
    }
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case 'imaging': return '#4285F4';
      case 'lab': return '#34A853';
      case 'diagnostics': return '#EA4335';
      case 'general': return '#FBBC05';
      default: return '#9C27B0';
    }
  };

  // const handleViewRecord = (record) => {
  //   setSelectedRecord(record);
  //   // In a real app, this would open the medical record
  //   alert(`Viewing ${record.type} record from ${formatDate(record.date)}`);
  // };

  const handleDownloadRecord = (record) => {
    // In a real app, this would download the file
    alert(`Downloading ${record.file}`);
  };

  const handleShareRecord = (record) => {
    // In a real app, this would open a share dialog
    alert(`Sharing ${record.type} record with another provider`);
  };

  return (
    <div className="records-container">
      <Sidebar />
      <div className="records-main">
        <Navbar />
        <div className="records-content">
          <div className="records-header">
            <div className="header-text">
              <h1>Medical Records</h1>
              <p>Access your complete medical history and test results</p>
            </div>
            <button className="btn-request-records">
              <i className="fas fa-file-import"></i>
              Request Records
            </button>
          </div>

          <div className="records-summary">
            <div className="summary-card">
              <div className="summary-icon" style={{background: "linear-gradient(135deg, #4285F4 0%, #5c6bc0 100%)"}}>
                <i className="fas fa-file-medical"></i>
              </div>
              <div className="summary-info">
                <h3>{medicalRecords.length}</h3>
                <p>Total Records</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon" style={{background: "linear-gradient(135deg, #34A853 0%, #4CAF50 100%)"}}>
                <i className="fas fa-x-ray"></i>
              </div>
              <div className="summary-info">
                <h3>{medicalRecords.filter(r => r.category === 'imaging').length}</h3>
                <p>Imaging Studies</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon" style={{background: "linear-gradient(135deg, #EA4335 0%, #F44336 100%)"}}>
                <i className="fas fa-vial"></i>
              </div>
              <div className="summary-info">
                <h3>{medicalRecords.filter(r => r.category === 'lab').length}</h3>
                <p>Lab Tests</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon" style={{background: "linear-gradient(135deg, #FBBC05 0%, #FF9800 100%)"}}>
                <i className="fas fa-heartbeat"></i>
              </div>
              <div className="summary-info">
                <h3>{medicalRecords.filter(r => r.category === 'diagnostics').length}</h3>
                <p>Diagnostics</p>
              </div>
            </div>
          </div>

          <div className="records-filters">
            <button 
              className={activeCategory === "all" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveCategory("all")}
            >
              <i className="fas fa-list"></i> All Records
            </button>
            <button 
              className={activeCategory === "imaging" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveCategory("imaging")}
            >
              <i className="fas fa-x-ray"></i> Imaging
            </button>
            <button 
              className={activeCategory === "lab" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveCategory("lab")}
            >
              <i className="fas fa-vial"></i> Lab Tests
            </button>
            <button 
              className={activeCategory === "diagnostics" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveCategory("diagnostics")}
            >
              <i className="fas fa-heartbeat"></i> Diagnostics
            </button>
            <button 
              className={activeCategory === "general" ? "filter-btn active" : "filter-btn"} 
              onClick={() => setActiveCategory("general")}
            >
              <i className="fas fa-stethoscope"></i> General
            </button>
          </div>

          <div className="records-list">
            {filteredRecords.length > 0 ? (
              filteredRecords.map(record => (
                <div key={record.id} className="record-card">
                  <div className="record-icon" style={{backgroundColor: getCategoryColor(record.category)}}>
                    <i className={getCategoryIcon(record.category)}></i>
                  </div>
                  
                  <div className="record-details">
                    <div className="record-main-info">
                      <h3>{record.type}</h3>
                      <p className="record-doctor">{record.doctor} • {record.specialty}</p>
                      <p className="record-date">
                        <i className="fas fa-calendar-alt"></i>
                        {formatDate(record.date)}
                      </p>
                      <p className="record-notes">{record.notes}</p>
                    </div>
                    
                    <div className="record-file">
                      <i className="fas fa-file-pdf"></i>
                      <span>{record.file}</span>
                    </div>
                  </div>
                  
                  <div className="record-actions">
                    <button 
                      className="btn-view"
                      // onClick={() => handleViewRecord(record)}
                    >
                      <i className="fas fa-eye"></i> View
                    </button>
                    <button 
                      className="btn-download"
                      onClick={() => handleDownloadRecord(record)}
                    >
                      <i className="fas fa-download"></i> Download
                    </button>
                    <button 
                      className="btn-share"
                      onClick={() => handleShareRecord(record)}
                    >
                      <i className="fas fa-share-alt"></i> Share
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-records">
                <i className="fas fa-file-medical-alt"></i>
                <h3>No records found</h3>
                <p>You don't have any {activeCategory !== "all" ? activeCategory : ""} medical records.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Records;