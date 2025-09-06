import React, { useState } from "react";
import Navbar from "../../components/patient/Navbar";
import Sidebar from "../../components/patient/Sidebar";
import "../../index.css";

const Payments = () => {
  const [activeTab, setActiveTab] = useState("history");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Sample payment data
  const paymentHistory = [
    { id: 1, date: "2025-07-01", description: "Video Consultation - Dr. Smith", amount: "$50", status: "Paid" },
    { id: 2, date: "2025-06-15", description: "Medication Prescription", amount: "$30", status: "Pending" },
    { id: 3, date: "2025-06-10", description: "Annual Checkup", amount: "$120", status: "Paid" },
    { id: 4, date: "2025-05-22", description: "Lab Test Results", amount: "$45", status: "Paid" },
    { id: 5, date: "2025-05-15", description: "Specialist Consultation", amount: "$85", status: "Refunded" }
  ];

  const upcomingPayments = [
    { id: 1, date: "2025-08-05", description: "Upcoming Consultation", amount: "$50", dueDate: "2025-08-04" },
    { id: 2, date: "2025-08-12", description: "Physical Therapy Session", amount: "$75", dueDate: "2025-08-11" }
  ];

  return (
    <div className="payments-container">
      <Sidebar />
      <div className="payments-main">
        <Navbar />
        
        {/* Payment Modal */}
        {showPaymentModal && (
          <div className="payment-modal">
            <div className="payment-modal-content">
              <div className="payment-modal-header">
                <h3>Make a Payment</h3>
                <button 
                  className="close-modal"
                  onClick={() => setShowPaymentModal(false)}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="payment-modal-body">
                <div className="form-group">
                  <label>Select Payment Method</label>
                  <div className="payment-methods">
                    <div 
                      className={`method-option ${paymentMethod === 'card' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('card')}
                    >
                      <i className="fas fa-credit-card"></i>
                      <span>Credit/Debit Card</span>
                    </div>
                    <div 
                      className={`method-option ${paymentMethod === 'paypal' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('paypal')}
                    >
                      <i className="fab fa-paypal"></i>
                      <span>PayPal</span>
                    </div>
                    <div 
                      className={`method-option ${paymentMethod === 'insurance' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('insurance')}
                    >
                      <i className="fas fa-heartbeat"></i>
                      <span>Insurance</span>
                    </div>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="card-form">
                    <div className="form-group">
                      <label>Card Number</label>
                      <input type="text" placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Expiry Date</label>
                        <input type="text" placeholder="MM/YY" />
                      </div>
                      <div className="form-group">
                        <label>CVV</label>
                        <input type="text" placeholder="123" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Cardholder Name</label>
                      <input type="text" placeholder="John Doe" />
                    </div>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="paypal-info">
                    <p>You will be redirected to PayPal to complete your payment securely.</p>
                    <div className="paypal-logo">
                      <i className="fab fa-paypal"></i>
                    </div>
                  </div>
                )}

                {paymentMethod === 'insurance' && (
                  <div className="insurance-info">
                    <div className="form-group">
                      <label>Insurance Provider</label>
                      <select>
                        <option value="">Select Provider</option>
                        <option value="aetna">Aetna</option>
                        <option value="bluecross">Blue Cross Blue Shield</option>
                        <option value="united">UnitedHealthcare</option>
                        <option value="cigna">Cigna</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Member ID</label>
                      <input type="text" placeholder="Your member ID" />
                    </div>
                    <div className="form-group">
                      <label>Group Number</label>
                      <input type="text" placeholder="Group number (if applicable)" />
                    </div>
                  </div>
                )}

                <div className="payment-summary">
                  <h4>Payment Summary</h4>
                  <div className="summary-item">
                    <span>Consultation Fee</span>
                    <span>$50.00</span>
                  </div>
                  <div className="summary-item">
                    <span>Tax</span>
                    <span>$3.50</span>
                  </div>
                  <div className="summary-item total">
                    <span>Total</span>
                    <span>$53.50</span>
                  </div>
                </div>
              </div>
              <div className="payment-modal-footer">
                <button 
                  className="btn-cancel"
                  onClick={() => setShowPaymentModal(false)}
                >
                  Cancel
                </button>
                <button className="btn-pay-now">
                  Pay Now
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="payments-content">
          <div className="payments-header">
            <h1>Payment Management</h1>
            <p>View your payment history and manage upcoming payments</p>
          </div>

          <div className="payment-actions">
            <button 
              className="btn-pay"
              onClick={() => setShowPaymentModal(true)}
            >
              <i className="fas fa-plus-circle"></i>
              Make a Payment
            </button>
            <div className="balance-card">
              <div className="balance-icon">
                <i className="fas fa-wallet"></i>
              </div>
              <div className="balance-info">
                <h3>Current Balance</h3>
                <p className="balance-amount">$30.00</p>
                <span className="balance-status">1 pending payment</span>
              </div>
            </div>
          </div>

          <div className="payments-tabs">
            <button 
              className={`tab-button ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              <i className="fas fa-history"></i>
              Payment History
            </button>
            <button 
              className={`tab-button ${activeTab === 'upcoming' ? 'active' : ''}`}
              onClick={() => setActiveTab('upcoming')}
            >
              <i className="fas fa-calendar-alt"></i>
              Upcoming Payments
            </button>
            <button 
              className={`tab-button ${activeTab === 'methods' ? 'active' : ''}`}
              onClick={() => setActiveTab('methods')}
            >
              <i className="fas fa-credit-card"></i>
              Payment Methods
            </button>
          </div>

          <div className="payments-body">
            {activeTab === 'history' && (
              <div className="payment-history">
                <h2>Payment History</h2>
                <div className="payment-table-container">
                  <table className="payment-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paymentHistory.map(payment => (
                        <tr key={payment.id}>
                          <td>{payment.date}</td>
                          <td>{payment.description}</td>
                          <td className="amount">{payment.amount}</td>
                          <td>
                            <span className={`status-badge ${payment.status.toLowerCase()}`}>
                              {payment.status}
                            </span>
                          </td>
                          <td>
                            <button className="action-btn">
                              <i className="fas fa-receipt"></i> Receipt
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'upcoming' && (
              <div className="upcoming-payments">
                <h2>Upcoming Payments</h2>
                {upcomingPayments.length > 0 ? (
                  <div className="upcoming-cards">
                    {upcomingPayments.map(payment => (
                      <div key={payment.id} className="upcoming-card">
                        <div className="upcoming-icon">
                          <i className="fas fa-calendar-check"></i>
                        </div>
                        <div className="upcoming-details">
                          <h3>{payment.description}</h3>
                          <p>Scheduled for: {payment.date}</p>
                          <p className="due-date">Due: {payment.dueDate}</p>
                        </div>
                        <div className="upcoming-amount">
                          <span>{payment.amount}</span>
                          <button className="btn-pay-now-sm">
                            Pay Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <i className="fas fa-check-circle"></i>
                    <h3>No Upcoming Payments</h3>
                    <p>You don't have any scheduled payments at this time.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'methods' && (
              <div className="payment-methods-tab">
                <h2>Payment Methods</h2>
                <div className="saved-methods">
                  <div className="method-card">
                    <div className="method-icon">
                      <i className="fas fa-credit-card"></i>
                    </div>
                    <div className="method-details">
                      <h3>Visa ending in 3456</h3>
                      <p>Expires: 12/25</p>
                    </div>
                    <div className="method-actions">
                      <button className="action-btn">
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="action-btn">
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="method-card">
                    <div className="method-icon">
                      <i className="fab fa-paypal"></i>
                    </div>
                    <div className="method-details">
                      <h3>PayPal</h3>
                      <p>user@example.com</p>
                    </div>
                    <div className="method-actions">
                      <button className="action-btn">
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="action-btn">
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </div>
                  </div>
                  
                  <button className="add-method-btn">
                    <i className="fas fa-plus"></i>
                    Add Payment Method
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payments;