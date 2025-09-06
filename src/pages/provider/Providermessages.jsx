import React, { useState, useEffect, useRef } from "react";
import Navbar from "../../components/provider/Navbar";
import Sidebar from "../../components/provider/Sidebar";
import "../../index.css";

const Messages = ({ 
  conversations, 
  onSendMessage, 
  onMarkAsRead, 
  onStartVideoCall,
  onStartVoiceCall,
  onArchiveConversation
}) => {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterUnread, setFilterUnread] = useState(false);
  const messagesEndRef = useRef(null);

  // Filter conversations based on search and unread filter
  const filteredConversations = conversations.filter(conversation => {
    const matchesSearch = searchQuery === "" || 
                         conversation.patientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesUnread = !filterUnread || conversation.unreadCount > 0;
    
    return matchesSearch && matchesUnread;
  });

  // Scroll to bottom of messages when conversation changes or new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [selectedConversation]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectConversation = (conversation) => {
    setSelectedConversation(conversation);
    if (conversation.unreadCount > 0) {
      onMarkAsRead && onMarkAsRead(conversation.id);
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim() === "" || !selectedConversation) return;
    
    onSendMessage && onSendMessage(selectedConversation.id, newMessage);
    setNewMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInHours = (now - messageTime) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return messageTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return messageTime.toLocaleDateString();
    }
  };

  const MessageBubble = ({ message, isOwn }) => (
    <div className={`message-bubble ${isOwn ? 'own' : 'theirs'}`}>
      <div className="message-content">
        <p>{message.content}</p>
        <span className="message-time">{formatTime(message.timestamp)}</span>
      </div>
      {message.status && isOwn && (
        <div className="message-status">
          <i className={`fas ${message.status === 'read' ? 'fa-check-double' : 'fa-check'}`}></i>
        </div>
      )}
    </div>
  );

  const ConversationItem = ({ conversation }) => (
    <div 
      className={`conversation-item ${selectedConversation?.id === conversation.id ? 'active' : ''} ${conversation.unreadCount > 0 ? 'unread' : ''}`}
      onClick={() => handleSelectConversation(conversation)}
    >
      <div className="conversation-avatar">
        <img 
          src={conversation.patientImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(conversation.patientName)}&background=4285F4&color=fff&size=50`} 
          alt={conversation.patientName}
        />
        {conversation.isOnline && <span className="online-indicator"></span>}
      </div>
      
      <div className="conversation-info">
        <div className="conversation-header">
          <h4>{conversation.patientName}</h4>
          <span className="conversation-time">{formatTime(conversation.lastMessageTimestamp)}</span>
        </div>
        
        <div className="conversation-preview">
          <p>{conversation.lastMessage}</p>
          {conversation.unreadCount > 0 && (
            <span className="unread-badge">{conversation.unreadCount}</span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="messages-provider">
      {/* Sidebar with conversation list */}
      <div className="conversations-sidebar">
        <div className="sidebar-header">
          <h2>Messages</h2>
          <button className="btn-new-conversation">
            <i className="fas fa-plus"></i>
          </button>
        </div>
        
        <div className="conversation-filters">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input 
              type="text" 
              placeholder="Search conversations..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <button 
            className={`filter-btn ${filterUnread ? 'active' : ''}`}
            onClick={() => setFilterUnread(!filterUnread)}
          >
            <i className="fas fa-envelope"></i>
            <span>Unread</span>
          </button>
        </div>
        
        <div className="conversations-list">
          {filteredConversations.length > 0 ? (
            filteredConversations.map(conversation => (
              <ConversationItem 
                key={conversation.id} 
                conversation={conversation} 
              />
            ))
          ) : (
            <div className="empty-conversations">
              <i className="fas fa-comments"></i>
              <p>No conversations found</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Main chat area */}
      <div className="chat-area">
        {selectedConversation ? (
          <>
            <div className="chat-header">
              <div className="chat-patient-info">
                <div className="patient-avatar">
                  <img 
                    src={selectedConversation.patientImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedConversation.patientName)}&background=4285F4&color=fff&size=50`} 
                    alt={selectedConversation.patientName}
                  />
                  {selectedConversation.isOnline && <span className="online-indicator"></span>}
                </div>
                
                <div className="patient-details">
                  <h3>{selectedConversation.patientName}</h3>
                  <p>{selectedConversation.patientInfo}</p>
                </div>
              </div>
              
              <div className="chat-actions">
                <button 
                  className="btn-action"
                  onClick={() => onStartVideoCall && onStartVideoCall(selectedConversation)}
                  title="Video call"
                >
                  <i className="fas fa-video"></i>
                </button>
                
                <button 
                  className="btn-action"
                  onClick={() => onStartVoiceCall && onStartVoiceCall(selectedConversation)}
                  title="Voice call"
                >
                  <i className="fas fa-phone"></i>
                </button>
                
                <button 
                  className="btn-action"
                  onClick={() => onArchiveConversation && onArchiveConversation(selectedConversation.id)}
                  title="Archive conversation"
                >
                  <i className="fas fa-archive"></i>
                </button>
                
                <button className="btn-more">
                  <i className="fas fa-ellipsis-v"></i>
                </button>
              </div>
            </div>
            
            <div className="messages-container">
              <div className="messages-list">
                {selectedConversation.messages.map(message => (
                  <MessageBubble 
                    key={message.id} 
                    message={message} 
                    isOwn={message.sender === 'provider'} 
                  />
                ))}
                <div ref={messagesEndRef} />
              </div>
            </div>
            
            <div className="message-input-container">
              <div className="message-input-actions">
                <button className="btn-attachment">
                  <i className="fas fa-paperclip"></i>
                </button>
                <button className="btn-emoji">
                  <i className="fas fa-smile"></i>
                </button>
              </div>
              
              <div className="message-input">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type a message..."
                  rows="1"
                />
              </div>
              
              <button 
                className="btn-send"
                onClick={handleSendMessage}
                disabled={newMessage.trim() === ""}
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </>
        ) : (
          <div className="no-conversation-selected">
            <div className="placeholder-content">
              <i className="fas fa-comment-medical"></i>
              <h3>Select a conversation</h3>
              <p>Choose a conversation from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Default props with sample data
Messages.defaultProps = {
  conversations: [
    {
      id: 1,
      patientId: 101,
      patientName: "Sarah Johnson",
      patientImage: "",
      patientInfo: "45 years • Hypertension, Diabetes",
      lastMessage: "Thank you for the advice, doctor!",
      lastMessageTimestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      unreadCount: 0,
      isOnline: true,
      messages: [
        {
          id: 1,
          sender: "patient",
          content: "Hello Dr. Smith, I've been experiencing some discomfort with my medication.",
          timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 2,
          sender: "provider",
          content: "Hello Sarah, can you describe the symptoms you're experiencing?",
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 3,
          sender: "patient",
          content: "I've been having headaches and feeling nauseous after taking the new medication.",
          timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 4,
          sender: "provider",
          content: "I see. Let's adjust the dosage. Please take half the dose for the next 3 days and see if symptoms improve.",
          timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 5,
          sender: "patient",
          content: "Thank you for the advice, doctor!",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          status: "read"
        }
      ]
    },
    {
      id: 2,
      patientId: 102,
      patientName: "Michael Brown",
      patientImage: "",
      patientInfo: "52 years • Diabetes, Obesity",
      lastMessage: "When should I schedule my next appointment?",
      lastMessageTimestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      unreadCount: 3,
      isOnline: false,
      messages: [
        {
          id: 1,
          sender: "provider",
          content: "Hello Michael, I've reviewed your latest test results.",
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 2,
          sender: "patient",
          content: "What did they show?",
          timestamp: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 3,
          sender: "provider",
          content: "Your blood sugar levels have improved, but we need to work on your cholesterol.",
          timestamp: new Date(Date.now() - 1.2 * 24 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 4,
          sender: "patient",
          content: "When should I schedule my next appointment?",
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          status: "delivered"
        }
      ]
    },
    {
      id: 3,
      patientId: 103,
      patientName: "Emily Davis",
      patientImage: "",
      patientInfo: "32 years • Migraine, Anxiety",
      lastMessage: "The new medication is working well, thank you!",
      lastMessageTimestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
      unreadCount: 0,
      isOnline: true,
      messages: [
        {
          id: 1,
          sender: "patient",
          content: "Dr. Smith, I've been getting fewer migraines since starting the new treatment.",
          timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 2,
          sender: "provider",
          content: "That's excellent news, Emily! How many migraines have you had this week?",
          timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 3,
          sender: "patient",
          content: "Only two, compared to my usual five or six.",
          timestamp: new Date(Date.now() - 3.5 * 24 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 4,
          sender: "provider",
          content: "Great progress. Let's continue with the current dosage for another month.",
          timestamp: new Date(Date.now() - 3.2 * 24 * 60 * 60 * 1000).toISOString(),
          status: "read"
        },
        {
          id: 5,
          sender: "patient",
          content: "The new medication is working well, thank you!",
          timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          status: "read"
        }
      ]
    }
  ],
  onSendMessage: (conversationId, message) => console.log('Send message:', conversationId, message),
  onMarkAsRead: (conversationId) => console.log('Mark as read:', conversationId),
  onStartVideoCall: (conversation) => console.log('Start video call:', conversation),
  onStartVoiceCall: (conversation) => console.log('Start voice call:', conversation),
  onArchiveConversation: (conversationId) => console.log('Archive conversation:', conversationId),
};

export default Messages;