"use client";

import { motion } from "framer-motion";
import { Search, ArrowUpRight, ArrowDownLeft, Calendar, Tag, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function Transactions() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const transactions = [
    { id: "TXN-882190", name: "Amazon Web Services", category: "Cloud Services", amount: -149.99, date: "Mar 15, 2024", type: "out", status: "Completed" },
    { id: "TXN-882191", name: "Salary Deposit", category: "Income", amount: 4200.00, date: "Mar 14, 2024", type: "in", status: "Completed" },
    { id: "TXN-882192", name: "Apple Store", category: "Electronics", amount: -999.00, date: "Mar 12, 2024", type: "out", status: "Completed" },
    { id: "TXN-882193", name: "Starbucks Coffee", category: "Food & Drinks", amount: -12.50, date: "Mar 10, 2024", type: "out", status: "Pending" },
    { id: "TXN-882194", name: "Netflix Premium", category: "Entertainment", amount: -19.99, date: "Mar 09, 2024", type: "out", status: "Completed" },
    { id: "TXN-882195", name: "ATM Withdrawal", category: "Cash", amount: -200.00, date: "Mar 08, 2024", type: "out", status: "Completed" },
    { id: "TXN-882196", name: "Internal Transfer", category: "Savings", amount: 500.00, date: "Mar 07, 2024", type: "in", status: "Completed" },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <header className="view-header">
        <div>
          <h1>Transaction History</h1>
          <p className="text-dim">Tracking every dollar with unique transaction identifiers.</p>
        </div>
        <div className="search-history glass">
          <Search size={18} className="text-dim" />
          <input type="text" placeholder="Search by ID or recipient..." />
        </div>
      </header>

      <div className="txn-grid">
        {transactions.map((txn, i) => (
          <motion.div 
            key={txn.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="txn-card glass"
          >
            <div className="card-top">
              <div className={`icon-ring ${txn.type}`}>
                {txn.type === "in" ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
              </div>
              <div className="status-pill">{txn.status}</div>
            </div>
            
            <div className="card-mid">
              <h3>{txn.name}</h3>
              <div className="txn-id-row">
                <div className="txn-id-badge">{txn.id}</div>
                <button className="copy-btn" onClick={() => handleCopy(txn.id)}>
                  {copiedId === txn.id ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="card-bottom">
              <div className="meta-info">
                <div className="meta-item"><Calendar size={14} /> <span>{txn.date}</span></div>
                <div className="meta-item"><Tag size={14} /> <span>{txn.category}</span></div>
              </div>
              <div className={`amount ${txn.type === "in" ? "text-success" : "text-red"}`}>
                {txn.type === "in" ? "+" : "-"}${Math.abs(txn.amount).toFixed(2)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .view-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 40px; }
        .search-history { display: flex; align-items: center; gap: 12px; padding: 12px 24px; border-radius: 100px; width: 400px; }
        .search-history input { background: transparent; border: none; color: white; width: 100%; outline: none; }
        
        .txn-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
        .txn-card { padding: 24px; border-radius: 28px; display: flex; flex-direction: column; gap: 20px; transition: transform 0.2s; }
        .txn-card:hover { transform: translateY(-4px); border-color: rgba(255, 62, 62, 0.2); }
        
        .card-top { display: flex; justify-content: space-between; align-items: flex-start; }
        .icon-ring { width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
        .icon-ring.in { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .icon-ring.out { background: rgba(255, 62, 62, 0.1); color: #ff3e3e; }
        
        .status-pill { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding: 4px 12px; background: rgba(255, 255, 255, 0.05); border-radius: 100px; color: #a3a3a3; }
        
        .card-mid h3 { font-size: 1.25rem; font-weight: 700; margin-bottom: 8px; }
        .txn-id-row { display: flex; align-items: center; gap: 8px; }
        .txn-id-badge { display: inline-block; font-family: monospace; font-size: 0.75rem; color: #525252; background: rgba(0, 0, 0, 0.2); padding: 4px 12px; border-radius: 6px; }
        .copy-btn { background: transparent; border: none; color: #525252; cursor: pointer; transition: color 0.2s; display: flex; align-items: center; }
        .copy-btn:hover { color: #ff3e3e; }
        
        .card-bottom { display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px solid rgba(255, 255, 255, 0.05); pt: 20px; }
        .meta-info { display: flex; flex-direction: column; gap: 6px; }
        .meta-item { display: flex; align-items: center; gap: 8px; font-size: 0.8rem; color: #525252; }
        .amount { font-size: 1.5rem; font-weight: 800; }
        
        .text-success { color: #10b981; }
        .text-red { color: #ff3e3e; }
        .text-dim { color: #a3a3a3; }
      `}</style>
    </motion.div>
  );
}
