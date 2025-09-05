// src/components/Chat/ChatInterface.jsx
import React, { useState } from 'react';
import { RotateCcw, Mic } from 'lucide-react';
import './ChatInterface.css';

const ChatInterface = () => {
  const [messages] = useState([
    {
      id: 1,
      sender: 'Oslo',
      content: 'Hello I\'m Oslo. Tell me what\'s on your mind',
      timestamp: new Date(),
      isBot: true
    },
    {
      id: 2,
      sender: 'User',
      content: 'Create leads on Tech targets',
      timestamp: new Date(),
      isBot: false
    },
    {
      id: 3,
      sender: 'Oslo',
      content: 'ICP updated to target Tech Companies. If you want to specify roles, locations, or other criteria for decision-makers, please let me know',
      timestamp: new Date(),
      isBot: true
    }
  ]);

  const [currentMessage, setCurrentMessage] = useState('');

  return (
    <div className="chat-interface">
      <div className="chat-content">
        <div className="chat-title-section">
          <div className="star-icon">✨</div>
          <h2>Oslo chat</h2>
        </div>

        <div className="messages-container">
          {messages.map((message) => (
            <div 
              key={message.id} 
              className={`message ${message.isBot ? 'bot-message' : 'user-message'}`}
            >
              <div className="message-content">
                <span>{message.content}</span>
                <span className="refresh-icon">
                  <RotateCcw size={16} />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="chat-input-container">
          <div className="input-wrapper">
            <input
              type="text"
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              placeholder=""
              className="chat-input"
            />
            <Mic size={20} className="mic-icon" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
