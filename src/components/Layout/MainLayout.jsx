// src/components/Layout/MainLayout.jsx
import React from 'react';
import Sidebar from '../Sidebar/Sidebar';
import ChatInterface from '../Chat/ChatInterface';
import TargetForm from '../TargetForm/TargetForm';
import TopBar from './TopBar';
import './MainLayout.css';

const MainLayout = () => {
  return (
    <div className="main-layout">
      <Sidebar />
      <div className="content-wrapper">
        <TopBar />
        <div className="content-area">
        <ChatInterface />
        <TargetForm />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;