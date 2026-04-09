"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Overview from "./Overview";
import Passbook from "./Passbook";
import Transactions from "./Transactions";
import AccountDetails from "./AccountDetails";
import VirtualCard from "./VirtualCard";
import { LogOut, Bell, Search, User, X } from "lucide-react";

interface DashboardProps {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeSection, setActiveSection] = useState("overview");
  const [showCard, setShowCard] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case "overview": return <Overview onNavigate={setActiveSection} />;
      case "passbook": return <Passbook />;
      case "history": return <Transactions />;
      case "details": return <AccountDetails />;
      default: return <Overview onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="dashboard-layout">
      <nav className="navbar glass">
        <div className="nav-left">
          <div className="nav-logo">CT</div>
          <span className="nav-brand">Crimson Trust</span>
        </div>
        
        <div className="nav-right">
          <div className="search-box">
            <Search size={18} className="text-dim" />
            <input type="text" placeholder="Search transactions..." />
          </div>
          <div className="nav-actions">
            <button className="icon-btn"><Bell size={20} /></button>
            <div className="user-profile">
              <div className="user-text">
                <span className="user-name">Sai Verma</span>
                <span className="user-status text-red">Premium</span>
              </div>
              <div className="avatar" onClick={onLogout}>
                <User size={24} />
              </div>
            </div>
            <button className="logout-btn" onClick={onLogout}>
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className="main-container">
        <Sidebar 
          activeSection={activeSection} 
          setActiveSection={setActiveSection} 
          onViewCard={() => setShowCard(true)}
        />
        <main className="content-area">
          {renderContent()}
        </main>
      </div>

      {showCard && (
        <div className="modal-overlay glass" onClick={() => setShowCard(false)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowCard(false)}>
              <X size={24} />
            </button>
            <VirtualCard />
          </div>
        </div>
      )}

      <style jsx>{`
        .dashboard-layout {
          min-height: 100vh;
          background: #0c0c0c;
        }
        .navbar {
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 40px;
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .nav-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .nav-logo {
          width: 38px;
          height: 38px;
          background: #ff3e3e;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.1rem;
        }
        .nav-brand {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        .nav-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .search-box {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 8px 16px;
          border-radius: 100px;
          display: flex;
          align-items: center;
          gap: 10px;
          width: 300px;
        }
        .search-box input {
          background: transparent;
          border: none;
          color: white;
          width: 100%;
          outline: none;
          font-size: 0.9rem;
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .icon-btn {
          background: transparent;
          border: none;
          color: #a3a3a3;
          cursor: pointer;
          transition: color 0.2s;
        }
        .icon-btn:hover { color: #ff3e3e; }
        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-left: 16px;
          border-left: 1px solid rgba(255, 255, 255, 0.1);
        }
        .user-text { text-align: right; }
        .user-name { display: block; font-weight: 600; font-size: 0.9rem; }
        .user-status { display: block; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
        .avatar {
          width: 42px;
          height: 42px;
          background: #1e1e1e;
          border: 2px solid #ff3e3e;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .avatar:hover { transform: scale(1.05); }
        .logout-btn {
          background: transparent;
          border: none;
          color: #ef4444;
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.2s;
        }
        .logout-btn:hover { opacity: 1; }
        .main-container {
          display: flex;
        }
        .content-area {
          flex: 1;
          padding: 40px;
          overflow-y: auto;
          max-height: calc(100vh - 80px);
        }
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0.8);
          backdrop-filter: blur(8px);
          animation: fadeIn 0.3s ease;
        }
        .modal-container {
          position: relative;
          width: 100%;
          max-width: 500px;
          animation: popUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .close-modal {
          position: absolute;
          top: -50px;
          right: 0;
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
          opacity: 0.6;
          transition: 0.3s;
        }
        .close-modal:hover { opacity: 1; transform: rotate(90deg); }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes popUp { 
          from { opacity: 0; transform: scale(0.8) translateY(20px); } 
          to { opacity: 1; transform: scale(1) translateY(0); } 
        }
      `}</style>
    </div>
  );
}
