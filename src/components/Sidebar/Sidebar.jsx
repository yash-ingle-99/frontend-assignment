import React from 'react';
import userImg from "../../assets/user.png";

import { 
  Home, 
  Rocket, 
  FileText, 
  Users, 
  BarChart2, 
  Mail, 
  Settings, 
  Play,
  Star,
  LogOut,
  PieChart
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const topItems = [
    { icon: Star, isActive: false, isTop: true, isSpecial: true }, 
    { icon: Home, isActive: true },
    { icon: Rocket, isActive: false },
    { icon: FileText, isActive: false },
    { icon: Users, isActive: false },
    { icon: PieChart, isActive: false }, 
    { icon: Mail, isActive: false }
  ];

  const bottomItems = [
    { icon: Settings, isActive: false },
    { icon: LogOut, isActive: false } 
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-nav sidebar-nav-top">
        <div className="nav-item top-item">
          <Star size={20} />
        </div>

        <div className="profile-avatar">
          <img src={userImg} alt="Profile" />
        </div>

        {/* Other nav items */}
        {topItems.slice(1).map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div 
              key={index} 
              className={`nav-item ${item.isActive ? 'active' : ''}`}
            >
              <IconComponent size={20} />
            </div>
          );
        })}
      </div>

      {/* Bottom Navigation */}
      <nav className="sidebar-nav sidebar-nav-bottom">
        {bottomItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div 
              key={index} 
              className={`nav-item ${item.isActive ? 'active' : ''}`}
            >
              <IconComponent size={20} />
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
