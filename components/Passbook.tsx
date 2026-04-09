"use client";

import { motion } from "framer-motion";
import { Download, Filter, FileText } from "lucide-react";

export default function Passbook() {
  const records = [
    { date: "2024-03-15", id: "TXN-882190", desc: "AWS Subscription Charges", type: "Debit", amount: 149.99, balance: 12450.80 },
    { date: "2024-03-14", id: "TXN-882191", desc: "Monthly Salary Credit", type: "Credit", amount: 4200.00, balance: 12600.79 },
    { date: "2024-03-12", id: "TXN-882192", desc: "Apple Store - Macbook Pro", type: "Debit", amount: 999.00, balance: 8400.79 },
    { date: "2024-03-10", id: "TXN-882193", desc: "Starbucks Coffee #221", type: "Debit", amount: 12.50, balance: 9399.79 },
    { date: "2024-03-08", id: "TXN-882194", desc: "Internal Transfer - Savings", type: "Credit", amount: 500.00, balance: 9412.29 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <header className="view-header">
        <div>
          <h1>Digital Passbook</h1>
          <p className="text-dim">Comprehensive record of all account activities.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline btn-sm"><Filter size={16} /> Filter</button>
          <button className="btn btn-primary btn-sm"><Download size={16} /> Export PDF</button>
        </div>
      </header>

      <div className="table-container glass">
        <table className="passbook-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Reference ID</th>
              <th>Description</th>
              <th>Entry Type</th>
              <th>Amount</th>
              <th>Running Balance</th>
            </tr>
          </thead>
          <tbody>
            {records.map((row, i) => (
              <tr key={i}>
                <td>{row.date}</td>
                <td className="font-mono text-dim">{row.id}</td>
                <td className="font-medium">{row.desc}</td>
                <td>
                  <span className={`badge ${row.type.toLowerCase()}`}>
                    {row.type}
                  </span>
                </td>
                <td className={row.type === "Credit" ? "text-success" : "text-red"}>
                  {row.type === "Credit" ? "+" : "-"}${row.amount.toFixed(2)}
                </td>
                <td className="font-bold">${row.balance.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style jsx>{`
        .view-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 32px; }
        .header-actions { display: flex; gap: 12px; }
        .table-container { border-radius: 24px; overflow: hidden; padding: 8px; }
        .passbook-table { width: 100%; border-collapse: collapse; }
        .passbook-table th { text-align: left; padding: 20px 24px; color: #525252; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid rgba(255, 255, 255, 0.05); }
        .passbook-table td { padding: 20px 24px; font-size: 0.9rem; border-bottom: 1px solid rgba(255, 255, 255, 0.02); }
        .passbook-table tr:hover { background: rgba(255, 255, 255, 0.01); }
        .badge { padding: 4px 10px; border-radius: 6px; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; }
        .badge.credit { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .badge.debit { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
        .font-mono { font-family: monospace; }
        .text-dim { color: #525252; }
        .text-success { color: #10b981; }
        .text-red { color: #ef4444; }
        .font-bold { font-weight: 700; }
        .font-medium { font-weight: 500; }
      `}</style>
    </motion.div>
  );
}
