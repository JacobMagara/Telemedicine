import React, { useState } from "react";
import Navbar from "../../components/patient/Navbar";
import Sidebar from "../../components/patient/Sidebar";
import Input from "../../components/Input";
import Button from "../../components/Button";
import "../../index.css";

const BookAppointment = () => {
  const [form, setForm] = useState({ 
    date: "", 
    time: "",
    doctor: "", 
    specialty: "",
    reason: "",
    type: "video"
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const doctors = [
    { id: 1, name: "Dr. Emily Smith", specialty: "Cardiology", available: true, rating: 4.8, nextAvailable: "Tomorrow" },
    { id: 2, name: "Dr. Michael Johnson", specialty: "Dermatology", available: true, rating: 4.7, nextAvailable: "Today" },
    { id: 3, name: "Dr. Sarah Williams", specialty: "Primary Care", available: false, rating: 4.9, nextAvailable: "Aug 30" },
    { id: 4, name: "Dr. Robert Brown", specialty: "Orthopedics", available: true, rating: 4.6, nextAvailable: "Tomorrow" },
    { id: 5, name: "Dr. Jennifer Lee", specialty: "Neurology", available: true, rating: 4.8, nextAvailable: "Today" }
  ];

  const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", 
    "11:00 AM", "11:30 AM", "2:00 PM", "2:30 PM", 
    "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Appointment booked with ${form.doctor} on ${form.date} at ${form.time}`);
  };

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setForm({ ...form, doctor: doctor.name, specialty: doctor.specialty });
    setCurrentStep(2);
  };

  const handleDateSelect = (date) => {
    setForm({ ...form, date });
    setCurrentStep(3);
  };

  const renderStep1 = () => (
    <div className="step-content">
      <h3>Select a Doctor</h3>
      <p className="step-description">Choose from our team of experienced healthcare professionals</p>
      
      <div className="doctors-grid">
        {doctors.map(doctor => (
          <div 
            key={doctor.id} 
            className={`doctor-card ${selectedDoctor?.id === doctor.id ? 'selected' : ''} ${!doctor.available ? 'unavailable' : ''}`}
            onClick={() => doctor.available && handleDoctorSelect(doctor)}
          >
            <div className="doctor-avatar">
              {doctor.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="doctor-info">
              <h4>{doctor.name}</h4>
              <p className="specialty">{doctor.specialty}</p>
              <div className="rating">
                <i className="fas fa-star"></i>
                <span>{doctor.rating}</span>
              </div>
            </div>
            <div className="availability">
              {doctor.available ? (
                <span className="available">Available</span>
              ) : (
                <span className="unavailable">Not Available</span>
              )}
              <p>Next: {doctor.nextAvailable}</p>
            </div>
            {!doctor.available && (
              <div className="overlay">
                <i className="fas fa-clock"></i>
                <span>Not Available</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="step-content">
      <h3>Select Date & Time</h3>
      <p className="step-description">Choose a convenient time for your appointment with {selectedDoctor?.name}</p>
      
      <div className="date-time-selection">
        <div className="calendar-section">
          <h4>Select Date</h4>
          <Input 
            type="date" 
            value={form.date} 
            onChange={(e) => handleDateSelect(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
        
        {form.date && (
          <div className="time-slots-section">
            <h4>Available Time Slots</h4>
            <div className="time-slots">
              {timeSlots.map(slot => (
                <div 
                  key={slot} 
                  className={`time-slot ${form.time === slot ? 'selected' : ''}`}
                  onClick={() => setForm({ ...form, time: slot })}
                >
                  {slot}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="step-content">
      <h3>Appointment Details</h3>
      <p className="step-description">Review and confirm your appointment details</p>
      
      <div className="appointment-summary">
        <div className="summary-card">
          <div className="summary-header">
            <h4>Appointment Summary</h4>
          </div>
          <div className="summary-details">
            <div className="detail-item">
              <span className="label">Doctor:</span>
              <span className="value">{form.doctor}</span>
            </div>
            <div className="detail-item">
              <span className="label">Specialty:</span>
              <span className="value">{form.specialty}</span>
            </div>
            <div className="detail-item">
              <span className="label">Date:</span>
              <span className="value">{new Date(form.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="detail-item">
              <span className="label">Time:</span>
              <span className="value">{form.time}</span>
            </div>
            <div className="detail-item">
              <span className="label">Appointment Type:</span>
              <span className="value">{form.type === 'video' ? 'Video Consultation' : 'In-Person'}</span>
            </div>
          </div>
        </div>
        
        <div className="appointment-type">
          <h4>Appointment Type</h4>
          <div className="type-options">
            <div 
              className={`type-option ${form.type === 'video' ? 'selected' : ''}`}
              onClick={() => setForm({ ...form, type: 'video' })}
            >
              <i className="fas fa-video"></i>
              <span>Video Consultation</span>
              <p>Connect with your doctor from home</p>
            </div>
            <div 
              className={`type-option ${form.type === 'in-person' ? 'selected' : ''}`}
              onClick={() => setForm({ ...form, type: 'in-person' })}
            >
              <i className="fas fa-hospital-user"></i>
              <span>In-Person Visit</span>
              <p>Visit the clinic for your appointment</p>
            </div>
          </div>
        </div>
        
        <div className="reason-section">
          <h4>Reason for Visit</h4>
          <textarea 
            placeholder="Please describe the reason for your appointment"
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
            rows="4"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="book-appointment-container">
      <Sidebar />
      <div className="book-appointment-main">
        <Navbar />
        <div className="book-appointment-content">
          <div className="booking-header">
            <h1>Book an Appointment</h1>
            <p>Schedule your consultation with our healthcare professionals</p>
          </div>
          
          <div className="booking-stepper">
            <div className="stepper">
              <div className={`step ${currentStep >= 1 ? 'active' : ''}`}>
                <div className="step-number">1</div>
                <span>Select Doctor</span>
              </div>
              <div className={`step ${currentStep >= 2 ? 'active' : ''}`}>
                <div className="step-number">2</div>
                <span>Date & Time</span>
              </div>
              <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
                <div className="step-number">3</div>
                <span>Confirm</span>
              </div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="booking-form">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            
            <div className="form-actions">
              {currentStep > 1 && (
                <Button 
                  type="button" 
                  className="btn-secondary"
                  onClick={() => setCurrentStep(currentStep - 1)}
                >
                  <i className="fas fa-arrow-left"></i> Back
                </Button>
              )}
              
              {currentStep < 3 ? (
                <Button 
                  type="button" 
                  className="btn-primary"
                  onClick={() => setCurrentStep(currentStep + 1)}
                  disabled={(currentStep === 1 && !selectedDoctor) || (currentStep === 2 && (!form.date || !form.time))}
                >
                  Next <i className="fas fa-arrow-right"></i>
                </Button>
              ) : (
                <Button type="submit" className="btn-confirm">
                  <i className="fas fa-calendar-check"></i> Confirm Appointment
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;