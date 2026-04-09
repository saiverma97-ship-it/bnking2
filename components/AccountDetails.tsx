"use client";

import { motion } from "framer-motion";
import { User, Shield, Smartphone, Mail, MapPin, Calendar, CheckCircle2 } from "lucide-react";

export default function AccountDetails() {
  const details = [
    { label: "Full Name", value: "Sai Verma", icon: User },
    { label: "Account Number", value: "4290 8812 9001 0211", icon: Shield },
    { label: "Phone Number", value: "+1 (555) 012-3456", icon: Smartphone },
    { label: "Email Address", value: "sai.verma@crimsontrust.com", icon: Mail },
    { label: "Branch Office", value: "Manhattan Financial District", icon: MapPin },
    { label: "Member Since", value: "January 14, 2024", icon: Calendar },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="details-container">
      <header className="view-header">
        <h1>Account Details</h1>
        <p className="text-dim">Secure profile management and security settings.</p>
      </header>

      <div className="grid-layout">
        <div className="profile-card glass">
          <div className="avatar-large">SV</div>
          <h3>Sai Verma</h3>
          <span className="badge-premium">Premium Client</span>
          <div className="status-indicator">
            <CheckCircle2 size={16} color="#10b981" />
            <span>KYC Verified</span>
          </div>
        </div>

        <div className="details-grid-wrapper">
          <div className="details-card glass">
            {details.map((item, i) => (
              <div key={i} className="detail-row">
                <div className="detail-label">
                  <item.icon size={18} className="text-dim" />
                  <span>{item.label}</span>
                </div>
                <span className="detail-value">{item.value}</span>
              </div>
            ))}
          </div>
          
          <div className="security-settings glass">
            <h4>Security & Privacy</h4>
            <div className="setting-item">
              <span>Two-Factor Authentication</span>
              <button className="toggle-btn active"></button>
            </div>
            <div className="setting-item">
              <span>Transaction ID Alerts</span>
              <button className="toggle-btn active"></button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .details-container { max-width: 900px; }
        .view-header { margin-bottom: 40px; }
        .grid-layout { display: grid; grid-template-columns: 300px 1fr; gap: 32px; }
        
        .profile-card { padding: 40px; text-align: center; border-radius: 32px; height: fit-content; }
        .avatar-large { width: 100px; height: 100px; background: linear-gradient(135deg, #222, #000); border: 3px solid #ff3e3e; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; font-weight: 800; margin: 0 auto 20px auto; color: #ff3e3e; }
        .badge-premium { display: inline-block; padding: 6px 16px; background: rgba(255, 62, 62, 0.1); color: #ff3e3e; border-radius: 100px; font-size: 0.8rem; font-weight: 700; margin-bottom: 16px; }
        .status-indicator { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 0.85rem; color: #a3a3a3; }
        
        .details-grid-wrapper { display: flex; flex-direction: column; gap: 32px; }
        .details-card { padding: 12px; border-radius: 32px; }
        .detail-row { display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; border-bottom: 1px solid rgba(255, 255, 255, 0.05); }
        .detail-row:last-child { border-bottom: none; }
        .detail-label { display: flex; align-items: center; gap: 12px; color: #a3a3a3; font-weight: 500; }
        .detail-value { font-weight: 600; color: white; }
        
        .security-settings { padding: 32px; border-radius: 32px; }
        .security-settings h4 { margin-bottom: 24px; font-size: 1.1rem; }
        .setting-item { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; }
        .toggle-btn { width: 44px; height: 24px; background: #333; border-radius: 100px; border: none; position: relative; cursor: pointer; }
        .toggle-btn::after { content: ""; position: absolute; left: 4px; top: 4px; width: 16px; height: 16px; background: white; border-radius: 50%; transition: 0.3s; }
        .toggle-btn.active { background: #ff3e3e; }
        .toggle-btn.active::after { transform: translateX(20px); }
        .text-dim { color: #525252; }
      `}</style>
    </motion.div>
  );
}
