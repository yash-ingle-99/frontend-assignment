// src/components/TargetForm/TargetForm.jsx
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './TargetForm.css';

const TargetForm = () => {
  const [formData, setFormData] = useState({
    companyHeadcount: '1-10...',
    companyLocations: 'India...',
    revenueRange: '50L - 1Cr...',
    department: ''
  });

  // Tabs now live in TopBar

  const handleDropdownChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="target-form">
      <div className="form-content">
        <div className="form-header">
          <h2>Let's define your <span className="highlight">targets</span></h2>
          <p>Focus on the most relevant fields to shape your ICP — all fields are optional</p>
        </div>

        <div className="form-sections">
          {/* Company Profile Section */}
          <div className="form-section">
            <h3>Company Profile</h3>
            
            <div className="form-group">
              <label>Company Headcount</label>
              <div className="dropdown-wrapper">
                <select 
                  value={formData.companyHeadcount}
                  onChange={(e) => handleDropdownChange('companyHeadcount', e.target.value)}
                  className="form-select"
                >
                  <option value="1-10...">1-10...</option>
                  <option value="11-50">11-50</option>
                  <option value="51-200">51-200</option>
                  <option value="201-500">201-500</option>
                  <option value="501-1000">501-1000</option>
                  <option value="1000+">1000+</option>
                </select>
                <ChevronDown className="dropdown-icon" size={16} />
              </div>
            </div>

            <div className="form-group">
              <label>Company HQ Locations</label>
              <div className="dropdown-wrapper">
                <select 
                  value={formData.companyLocations}
                  onChange={(e) => handleDropdownChange('companyLocations', e.target.value)}
                  className="form-select"
                >
                  <option value="India...">India...</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                </select>
                <ChevronDown className="dropdown-icon" size={16} />
              </div>
            </div>

            <div className="form-group">
              <label>Revenue range</label>
              <div className="dropdown-wrapper">
                <select 
                  value={formData.revenueRange}
                  onChange={(e) => handleDropdownChange('revenueRange', e.target.value)}
                  className="form-select"
                >
                  <option value="50L - 1Cr...">50L - 1Cr...</option>
                  <option value="1Cr - 5Cr">1Cr - 5Cr</option>
                  <option value="5Cr - 10Cr">5Cr - 10Cr</option>
                  <option value="10Cr - 50Cr">10Cr - 50Cr</option>
                  <option value="50Cr+">50Cr+</option>
                </select>
                <ChevronDown className="dropdown-icon" size={16} />
              </div>
            </div>
          </div>

          {/* Prospect Profile Section */}
          <div className="form-section">
            <h3>Prospect Profile</h3>
            
            <div className="form-group">
              <label>Department</label>
              <div className="dropdown-wrapper">
                <select 
                  value={formData.department}
                  onChange={(e) => handleDropdownChange('department', e.target.value)}
                  className="form-select"
                >
                  <option value="">Search department...</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Sales">Sales</option>
                  <option value="Marketing">Marketing</option>
                  <option value="HR">Human Resources</option>
                  <option value="Finance">Finance</option>
                  <option value="Operations">Operations</option>
                </select>
                <ChevronDown className="dropdown-icon" size={16} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TargetForm;