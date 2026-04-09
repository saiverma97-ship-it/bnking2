"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard, 
  TrendingUp, 
  TrendingDown,
  Eye,
  EyeOff
} from "lucide-react";
import CTScore from "./CTScore";

interface OverviewProps {
  onNavigate: (section: string) => void;
}

export default function Overview({ onNavigate }: OverviewProps) {
  const [showBalance, setShowBalance] = useState(false);
  const [showIncome, setShowIncome] = useState(false);
  const [showExpense, setShowExpense] = useState(false);
  const transactions = [
    { id: "TXN-882190", name: "Amazon Web Services", category: "Cloud Services", amount: -149.99, date: "Mar 15, 2024", type: "out" },
    { id: "TXN-882191", name: "Salary Deposit", category: "Income", amount: 4200.00, date: "Mar 14, 2024", type: "in" },
    { id: "TXN-882192", name: "Apple Store", category: "Electronics", amount: -999.00, date: "Mar 12, 2024", type: "out" },
    { id: "TXN-882193", name: "Starbucks Coffee", category: "Food & Drinks", amount: -12.50, date: "Mar 10, 2024", type: "out" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="overview-container"
    >
      <header className="view-header">
        <div>
          <h1>Welcome, Sai Verma</h1>
          <p className="text-dim">Your financial empire at a glance.</p>
        </div>
        <button className="btn btn-primary">
          <ArrowUpRight size={18} />
          Send Money
        </button>
      </header>

      <div className="stats-grid">
        <div className="card balance-card">
          <div className="card-info" onClick={() => setShowBalance(!showBalance)} style={{ cursor: 'pointer' }}>
            <span className="label">Total Balance {showBalance ? <EyeOff size={12} style={{ marginLeft: 8 }} /> : <Eye size={12} style={{ marginLeft: 8 }} />}</span>
            <h2 className="balance">
              {showBalance ? "$12,450.80" : "$ ••••••••"}
            </h2>
            <div className="card-number">
              <span>****</span><span>****</span><span>****</span><span>4290</span>
            </div>
          </div>
          <div className="card-brand">
            <CreditCard size={32} opacity={0.2} />
            <span className="card-type">VISA INFINITE</span>
          </div>
        </div>

        <div className="card stat-card" onClick={() => setShowIncome(!showIncome)} style={{ cursor: 'pointer' }}>
          <div className="stat-icon income">{showIncome ? <TrendingUp size={20} /> : <Eye size={20} />}</div>
          <div className="stat-content">
            <span className="label">Monthly Income</span>
            <h3 className="value text-success">
              {showIncome ? "+$4,200.00" : "+$ ••••"}
            </h3>
            <span className="stat-meta">{showIncome ? "12% from last month" : "Tap to reveal"}</span>
          </div>
        </div>

        <div className="card stat-card" onClick={() => setShowExpense(!showExpense)} style={{ cursor: 'pointer' }}>
          <div className="stat-icon expense">{showExpense ? <TrendingDown size={20} /> : <Eye size={20} />}</div>
          <div className="stat-content">
            <span className="label">Monthly Expenses</span>
            <h3 className="value text-red">
              {showExpense ? "-$1,850.40" : "-$ ••••"}
            </h3>
            <span className="stat-meta">{showExpense ? "5% from last month" : "Tap to reveal"}</span>
          </div>
        </div>

        <CTScore />
      </div>

      <section className="recent-transactions">
        <div className="section-header">
          <h2>Recent Transactions</h2>
          <button className="btn-text" onClick={() => onNavigate("history")}>View All</button>
        </div>

        <div className="txn-list glass">
          {transactions.map((txn) => (
            <div key={txn.id} className="txn-item">
              <div className={`txn-icon ${txn.type}`}>
                {txn.type === "in" ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
              </div>
              <div className="txn-details">
                <span className="txn-name">{txn.name}</span>
                <span className="txn-meta">{txn.category} • {txn.date}</span>
              </div>
              <div className="txn-amount-wrap">
                <span className={`txn-amount ${txn.type === "in" ? "text-success" : "text-red"}`}>
                  {txn.type === "in" ? "+" : "-"}${Math.abs(txn.amount).toFixed(2)}
                </span>
                <span className="txn-id">{txn.id}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        .overview-container {
          max-width: 1100px;
        }
        .view-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }
        .view-header h1 { font-size: 2rem; margin-bottom: 4px; }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 48px;
        }
        .card {
          background: #121212;
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 28px;
          padding: 32px;
          transition: all 0.3s ease;
        }
        .card:hover { 
          transform: translateY(-4px) scale(1.01); 
          border-color: rgba(255, 62, 62, 0.4); 
          box-shadow: 0 15px 40px -15px rgba(255, 62, 62, 0.3);
        }
        
        .balance-card {
          background: linear-gradient(135deg, #1a1a1a 0%, #000 100%);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
          min-height: 220px;
        }
        .balance-card::before {
          content: "";
          position: absolute;
          top: -100px;
          right: -100px;
          width: 250px;
          height: 250px;
          background: radial-gradient(circle, rgba(255, 62, 62, 0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .balance-card .card-info {
          z-index: 1;
        }
        .balance-card .card-brand {
          flex-direction: row;
          align-items: center;
          width: 100%;
          justify-content: space-between;
          margin-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 20px;
        }
        .balance { font-size: 2.25rem; font-weight: 800; margin: 8px 0 16px 0; letter-spacing: -1px; }
        .card-number {
          display: flex;
          gap: 12px;
          color: #404040;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.85rem;
          letter-spacing: 3px;
        }
        .card-brand {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: flex-end;
          text-align: right;
        }
        .card-type { font-size: 0.7rem; letter-spacing: 2px; color: #525252; }
        
        .stat-card { display: flex; align-items: flex-start; gap: 20px; padding: 24px; }
        .stat-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .stat-icon.income { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .stat-icon.expense { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
        .label { font-size: 0.85rem; color: #a3a3a3; display: block; margin-bottom: 4px; }
        .value { font-size: 1.25rem; font-weight: 700; margin-bottom: 4px; }
        .stat-meta { font-size: 0.75rem; color: #525252; }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .section-header h2 { font-size: 1.5rem; }
        .btn-text { background: transparent; border: none; color: #ff3e3e; cursor: pointer; font-weight: 600; }
        
        .txn-list { padding: 8px; border-radius: 20px; }
        .txn-item {
          display: flex;
          align-items: center;
          padding: 16px 24px;
          border-radius: 16px;
          transition: background 0.2s;
        }
        .txn-item:hover { background: rgba(255, 255, 255, 0.03); }
        .txn-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 20px;
        }
        .txn-icon.in { background: rgba(16, 185, 129, 0.05); color: #10b981; }
        .txn-icon.out { background: rgba(255, 62, 62, 0.05); color: #ff3e3e; }
        .txn-details { flex: 1; }
        .txn-name { display: block; font-weight: 600; margin-bottom: 2px; }
        .txn-meta { font-size: 0.8rem; color: #525252; }
        .txn-amount-wrap { text-align: right; }
        .txn-amount { display: block; font-weight: 700; font-size: 1.1rem; }
        .txn-id { font-size: 0.65rem; color: #525252; font-family: monospace; }

        .text-success { color: #10b981; }
        .text-red { color: #ff3e3e; }
        .text-dim { color: #a3a3a3; }
      `}</style>
    </motion.div>
  );
}
