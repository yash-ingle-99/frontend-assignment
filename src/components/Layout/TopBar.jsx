// src/components/Layout/TopBar.jsx
import React, { useState } from 'react';
import { ArrowLeft, Edit3 } from 'lucide-react';

const TopBar = () => {
  const [activeTab, setActiveTab] = useState('Who');
  const tabs = ['Who', 'What/Why', 'Where', 'When'];

  return (
    <div className="topbar">
      <div className="title-actions">
        <ArrowLeft size={18} color="#98a2b3" />
        <span style={{fontWeight:600}}>Untitled List</span>
        <Edit3 size={16} color="#98a2b3" />
      </div>
      <div className="tabs">
        {tabs.map(tab => (
          <div
            key={tab}
            className={`tab-item ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </div>
        ))}
      </div>
      <div className="actions">
        <button className="save-btn-top">Save</button>
        <button className="make-btn-top">Make Campaign</button>
      </div>
    </div>
  );
};

export default TopBar;


