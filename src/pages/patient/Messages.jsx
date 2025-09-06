import React, { useState, useEffect, useRef } from "react";
import Navbar from "../../components/patient/Navbar";
import Sidebar from "../../components/patient/Sidebar";
import "../../index.css";

const Messages = () => {
  const [activeConversation, setActiveConversation] = useState(0);
  const [conversations, setConversations] = useState([
    {
      id: 1,
      doctor: {
        id: 101,
        name: "Dr. Sarah Smith",
        specialty: "Cardiologist",
        avatar: "SS",
        online: true
      },
      messages: [
        { id: 1, sender: "doctor", text: "Your lab results are ready. Everything looks good!", time: "10:30 AM", read: true },
        { id: 2, sender: "doctor", text: "Your cholesterol levels have improved significantly.", time: "10:32 AM", read: true },
        { id: 3, sender: "patient", text: "That's great news! Thank you, Doctor.", time: "10:45 AM", read: true },
        { id: 4, sender: "doctor", text: "Let's schedule a follow-up in 3 months.", time: "11:15 AM", read: false },
      ],
      unread: 1
    },
    {
      id: 2,
      doctor: {
        id: 102,
        name: "Dr. Jane Wilson",
        specialty: "Neurologist",
        avatar: "JW",
        online: false
      },
      messages: [
        { id: 1, sender: "doctor", text: "Please schedule a follow-up appointment.", time: "Yesterday", read: true },
        { id: 2, sender: "patient", text: "I've scheduled for next Tuesday at 2 PM.", time: "Yesterday", read: true },
      ],
      unread: 0
    },
    {
      id: 3,
      doctor: {
        id: 103,
        name: "Dr. Michael Chen",
        specialty: "Orthopedic Surgeon",
        avatar: "MC",
        online: true
      },
      messages: [
        { id: 1, sender: "doctor", text: "How is your recovery progressing?", time: "2 days ago", read: true },
      ],
      unread: 0
    }
  ]);

  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [conversations, activeConversation]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const updatedConversations = [...conversations];
    updatedConversations[activeConversation].messages.push({
      id: updatedConversations[activeConversation].messages.length + 1,
      sender: "patient",
      text: newMessage,
      time: "Just now",
      read: true
    });

    setConversations(updatedConversations);
    setNewMessage("");
  };

  const markAsRead = (conversationIndex) => {
    const updatedConversations = [...conversations];
    updatedConversations[conversationIndex].messages.forEach(msg => {
      msg.read = true;
    });
    updatedConversations[conversationIndex].unread = 0;
    setConversations(updatedConversations);
  };

  return (
    <div className="messages-page">
      <Sidebar />
      <div className="messages-main">
        <Navbar />
        <div className="messages-content">
          <div className="messages-container">
            <div className="conversations-sidebar">
              <div className="conversations-header">
                <h2>Messages</h2>
                <button className="new-chat-btn">
                  <i className="fas fa-plus"></i> New Chat
                </button>
              </div>
              
              <div className="conversations-list">
                {conversations.map((conversation, index) => (
                  <div 
                    key={conversation.id}
                    className={`conversation-item ${index === activeConversation ? 'active' : ''}`}
                    onClick={() => {
                      setActiveConversation(index);
                      markAsRead(index);
                    }}
                  >
                    <div className="doctor-avatar">
                      {conversation.doctor.avatar}
                      {conversation.doctor.online && <span className="online-indicator"></span>}
                    </div>
                    <div className="conversation-info">
                      <div className="conversation-header">
                        <h3 className="doctor-name">{conversation.doctor.name}</h3>
                        <span className="conversation-time">
                          {conversation.messages[conversation.messages.length - 1].time}
                        </span>
                      </div>
                      <p className="conversation-preview">
                        {conversation.messages[conversation.messages.length - 1].text}
                      </p>
                      <div className="conversation-meta">
                        <span className="doctor-specialty">{conversation.doctor.specialty}</span>
                        {conversation.unread > 0 && (
                          <span className="unread-badge">{conversation.unread}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="chat-container">
              {conversations[activeConversation] && (
                <>
                  <div className="chat-header">
                    <div className="chat-doctor-info">
                      <div className="chat-avatar">
                        {conversations[activeConversation].doctor.avatar}
                        {conversations[activeConversation].doctor.online && (
                          <span className="online-indicator"></span>
                        )}
                      </div>
                      <div>
                        <h3>{conversations[activeConversation].doctor.name}</h3>
                        <p>{conversations[activeConversation].doctor.specialty}</p>
                      </div>
                    </div>
                    <div className="chat-actions">
                      <button className="chat-action-btn">
                        <i className="fas fa-video"></i>
                      </button>
                      <button className="chat-action-btn">
                        <i className="fas fa-phone"></i>
                      </button>
                      <button className="chat-action-btn">
                        <i className="fas fa-ellipsis-v"></i>
                      </button>
                    </div>
                  </div>

                  <div className="messages-list">
                    {conversations[activeConversation].messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`message-item ${msg.sender === "patient" ? "sent" : "received"}`}
                      >
                        <div className="message-content">
                          <p className="message-text">{msg.text}</p>
                          <div className="message-meta">
                            <span className="message-time">{msg.time}</span>
                            {msg.sender === "patient" && (
                              <span className="message-status">
                                {msg.read ? (
                                  <i className="fas fa-check-double read"></i>
                                ) : (
                                  <i className="fas fa-check"></i>
                                )}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  <form className="message-form" onSubmit={handleSend}>
                    <div className="message-input-container">
                      <input
                        type="text"
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        className="message-input"
                      />
                      <div className="message-actions">
                        <button type="button" className="attachment-btn">Send
                          <i className="fas fa-paperclip"></i>
                        </button>
                        <button type="submit" className="send-btn">Send
                          <i className="fas fa-paper-plane"></i>
                        </button>
                      </div>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;