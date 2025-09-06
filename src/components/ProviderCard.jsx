import React, { useState } from "react";
import "../index.css";

const ProviderCard = ({ 
  provider, 
  onBookAppointment, 
  onViewProfile, 
  onMessage,
  variant = "default"
}) => {
  const [isFavorite, setIsFavorite] = useState(provider.isFavorite || false);
  
  const handleFavoriteToggle = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    // You would typically call an API here to update favorite status
  };

  const handleBookAppointment = (e) => {
    e.stopPropagation();
    onBookAppointment && onBookAppointment(provider);
  };

  const handleViewProfile = (e) => {
    e.stopPropagation();
    onViewProfile && onViewProfile(provider);
  };

  const handleMessage = (e) => {
    e.stopPropagation();
    onMessage && onMessage(provider);
  };

  // Calculate average rating
  const averageRating = provider.ratings && provider.ratings.length > 0 
    ? (provider.ratings.reduce((sum, rating) => sum + rating.value, 0) / provider.ratings.length).toFixed(1)
    : "No ratings";

  return (
    <div className={`provider-card ${variant}`}>
      <div className="provider-card-header">
        <div className="provider-image">
          <img 
            src={provider.image || `/api/placeholder/80/80?text=${provider.name.charAt(0)}`} 
            alt={provider.name}
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(provider.name)}&background=4285F4&color=fff&size=80`;
            }}
          />
          {provider.isOnline && <span className="online-indicator"></span>}
        </div>
        
        <div className="provider-info">
          <h3 className="provider-name">Dr. {provider.name}</h3>
          <p className="provider-specialty">{provider.specialty}</p>
          <p className="provider-qualifications">{provider.qualifications}</p>
          
          <div className="provider-rating">
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <i 
                  key={star} 
                  className={`fas fa-star ${star <= Math.round(averageRating) ? 'filled' : 'empty'}`}
                ></i>
              ))}
            </div>
            <span className="rating-value">{averageRating}</span>
            <span className="rating-count">({provider.ratings ? provider.ratings.length : 0})</span>
          </div>
        </div>
        
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteToggle}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <i className={`fas ${isFavorite ? 'fa-heart' : 'fa-heart'}`}></i>
        </button>
      </div>
      
      <div className="provider-card-body">
        <div className="provider-stats">
          <div className="stat">
            <i className="fas fa-user-md"></i>
            <span className="stat-value">{provider.experience || "5"}+ years</span>
            <span className="stat-label">Experience</span>
          </div>
          
          <div className="stat">
            <i className="fas fa-users"></i>
            <span className="stat-value">{provider.patientsCount || "500"}+</span>
            <span className="stat-label">Patients</span>
          </div>
          
          <div className="stat">
            <i className="fas fa-comment-medical"></i>
            <span className="stat-value">{provider.consultations || "1.2k"}+</span>
            <span className="stat-label">Consultations</span>
          </div>
        </div>
        
        <div className="provider-languages">
          <h4>Languages</h4>
          <div className="language-tags">
            {provider.languages && provider.languages.map((language, index) => (
              <span key={index} className="language-tag">{language}</span>
            ))}
          </div>
        </div>
        
        {provider.availability && (
          <div className="provider-availability">
            <h4>Next Available</h4>
            <p>{provider.availability}</p>
          </div>
        )}
      </div>
      
      <div className="provider-card-footer">
        <button className="btn-primary" onClick={handleBookAppointment}>
          <i className="fas fa-calendar-check"></i>
          Book Appointment
        </button>
        
        <button className="btn-secondary" onClick={handleViewProfile}>
          <i className="fas fa-user-md"></i>
          View Profile
        </button>
        
        <button className="btn-icon" onClick={handleMessage} aria-label="Message provider">
          <i className="fas fa-comment-medical"></i>
        </button>
      </div>
    </div>
  );
};

// Default props for the component
ProviderCard.defaultProps = {
  provider: {
    id: 1,
    name: "Smith",
    specialty: "Cardiologist",
    qualifications: "MD, FACC",
    image: "",
    isOnline: true,
    isFavorite: false,
    experience: "15",
    patientsCount: "1200",
    consultations: "5.8k",
    languages: ["English", "Spanish"],
    availability: "Today, 4:30 PM",
    ratings: [
      { value: 5, comment: "Excellent doctor" },
      { value: 4, comment: "Very knowledgeable" },
      { value: 5, comment: "Great bedside manner" }
    ]
  }
};

export default ProviderCard;