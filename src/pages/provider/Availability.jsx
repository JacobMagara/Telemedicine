import React, { useState } from "react";
import { Calendar, Clock, Save, ToggleLeft, ToggleRight } from "lucide-react";
import Navbar from "../../components/provider/Navbar";
import Sidebar from "../../components/provider/Sidebar";
import "../../index.css"

const Availability = () => {
  const [availability, setAvailability] = useState([
    { day: "Monday", from: "09:00", to: "17:00", available: true },
    { day: "Tuesday", from: "09:00", to: "17:00", available: true },
    { day: "Wednesday", from: "09:00", to: "17:00", available: true },
    { day: "Thursday", from: "09:00", to: "17:00", available: true },
    { day: "Friday", from: "09:00", to: "15:00", available: true },
    { day: "Saturday", from: "", to: "", available: false },
    { day: "Sunday", from: "", to: "", available: false },
  ]);

  const handleChange = (index, field, value) => {
    const updated = [...availability];
    updated[index][field] = value;
    setAvailability(updated);
  };

  const toggleAvailability = (index) => {
    const updated = [...availability];
    updated[index].available = !updated[index].available;
    
    // Reset times when making unavailable
    if (!updated[index].available) {
      updated[index].from = "";
      updated[index].to = "";
    } else {
      // Set default times when making available
      updated[index].from = "09:00";
      updated[index].to = "17:00";
    }
    
    setAvailability(updated);
  };

  const handleSave = () => {
    console.log("Saved availability:", availability);
    // Show success notification
    const notification = document.createElement("div");
    notification.className = "save-notification";
    notification.innerHTML = `
      <div class="notification-content">
        <span class="checkmark">✓</span>
        Availability saved successfully!
      </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add("show");
    }, 10);
    
    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  };

  return (
    <div className="availability-container">
      <div className="availability-header">
        <div className="header-content">
          <Calendar size={32} className="header-icon" />
          <h2>Provider Availability</h2>
          <p>Set your weekly consultation hours</p>
        </div>
      </div>

      <div className="availability-content">
        <div className="availability-card">
          <div className="table-container">
            <table className="availability-table">
              <thead>
                <tr>
                  <th className="day-column">Day</th>
                  <th className="time-column">
                    <Clock size={16} className="icon-spacing" />
                    Start Time
                  </th>
                  <th className="time-column">End Time</th>
                  <th className="status-column">Available</th>
                </tr>
              </thead>
              <tbody>
                {availability.map((slot, index) => (
                  <tr key={slot.day} className={slot.available ? "available" : "unavailable"}>
                    <td className="day-cell">
                      <span className="day-name">{slot.day}</span>
                    </td>
                    <td className="time-cell">
                      <input
                        type="time"
                        value={slot.from}
                        onChange={(e) => handleChange(index, "from", e.target.value)}
                        disabled={!slot.available}
                        className="time-input"
                      />
                    </td>
                    <td className="time-cell">
                      <input
                        type="time"
                        value={slot.to}
                        onChange={(e) => handleChange(index, "to", e.target.value)}
                        disabled={!slot.available}
                        className="time-input"
                      />
                    </td>
                    <td className="status-cell">
                      <button 
                        className={`toggle-btn ${slot.available ? 'active' : ''}`}
                        onClick={() => toggleAvailability(index)}
                        aria-label={`Toggle ${slot.day} availability`}
                      >
                        {slot.available ? (
                          <ToggleRight size={24} className="toggle-icon" />
                        ) : (
                          <ToggleLeft size={24} className="toggle-icon" />
                        )}
                        <span className="toggle-status">
                          {slot.available ? 'Available' : 'Unavailable'}
                        </span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="availability-actions">
            <button onClick={handleSave} className="save-btn">
              <Save size={18} className="btn-icon" />
              Save Availability
            </button>
          </div>
        </div>

        <div className="availability-info">
          <h3>Availability Tips</h3>
          <ul>
            <li>Set your regular consultation hours for each day</li>
            <li>Patients will only be able to book appointments during available times</li>
            <li>You can set different hours for different days</li>
            <li>Mark days as unavailable when you're not taking appointments</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Availability;