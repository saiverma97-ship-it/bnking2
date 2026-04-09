"use client";

import { 
  BarChart3, 
  BookOpen, 
  History, 
  UserCircle, 
  PlusCircle, 
  CreditCard,
  ShieldCheck
} from "lucide-react";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onViewCard: () => void;
}

export default function Sidebar({ activeSection, setActiveSection, onViewCard }: SidebarProps) {
  const menuItems = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "passbook", label: "Passbook", icon: BookOpen },
    { id: "history", label: "Transactions", icon: History },
    { id: "details", label: "Account Details", icon: UserCircle },
  ];

  return (
    <aside className="sidebar">
      <div className="menu-group">
        <p className="menu-label">Main Menu</p>
        <ul className="nav-list">
          {menuItems.map((item) => (
            <li 
              key={item.id}
              className={`nav-item ${activeSection === item.id ? "active" : ""}`}
              onClick={() => setActiveSection(item.id)}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-footer">
        <div className="card-promo glass">
          <div className="promo-header">
            <CreditCard size={18} className="text-red" />
            <span>Virtual Card</span>
          </div>
          <p className="promo-text">Manage your CT Virtual Card instantly.</p>
          <button className="btn btn-primary btn-sm" onClick={onViewCard}>View Card</button>
        </div>
        
        <div className="security-badge">
          <ShieldCheck size={16} className="text-success" />
          <span>AES-256 Encrypted</span>
        </div>
      </div>

      <style jsx>{`
        .sidebar {
          width: 300px;
          height: calc(100vh - 80px);
          padding: 40px;
          border-right: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .menu-label {
          color: #525252;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 24px;
        }
        .nav-list {
          list-style: none;
        }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 20px;
          border-radius: 12px;
          color: #a3a3a3;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 4px;
          font-weight: 500;
        }
        .nav-item:hover {
          background: rgba(255, 255, 255, 0.03);
          color: white;
        }
        .nav-item.active {
          background: rgba(255, 62, 62, 0.1);
          color: #ff3e3e;
        }
        .sidebar-footer {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .card-promo {
          padding: 24px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .promo-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
          font-weight: 600;
          font-size: 0.9rem;
        }
        .promo-text {
          font-size: 0.8rem;
          color: #a3a3a3;
          margin-bottom: 16px;
        }
        .security-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #525252;
          font-size: 0.75rem;
        }
        .text-red { color: #ff3e3e; }
        .text-success { color: #10b981; }
      `}</style>
    </aside>
  );
}
