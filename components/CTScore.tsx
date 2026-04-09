"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap } from "lucide-react";

export default function CTScore() {
  const score = 842;
  const percentage = (score / 1000) * 100;

  return (
    <div className="score-container glass">
      <div className="score-header">
        <div className="header-left">
          <Zap size={18} className="text-red" />
          <span>Financial Power</span>
        </div>
        <div className="trust-badge">
          <ShieldCheck size={14} />
          <span>ELITE</span>
        </div>
      </div>

      <div className="gauge-wrapper">
        <svg viewBox="0 0 100 100" className="gauge-svg">
          <circle 
            className="gauge-bg" 
            cx="50" cy="50" r="45" 
          />
          <motion.circle 
            className="gauge-fill" 
            cx="50" cy="50" r="45"
            initial={{ strokeDasharray: "0 283" }}
            animate={{ strokeDasharray: `${(percentage * 283) / 100} 283` }}
            transition={{ duration: 2, ease: "easeOut", delay: 1 }}
          />
        </svg>
        <div className="score-content">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="score-number"
          >
            {score}
          </motion.span>
          <span className="score-label">CT-SCORE</span>
        </div>
      </div>

      <div className="score-footer">
        <p>Top 2% of Global Members</p>
        <div className="power-bar">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "84%" }}
            transition={{ duration: 1.5, delay: 2.5 }}
            className="power-fill"
          ></motion.div>
        </div>
      </div>

      <style jsx>{`
        .score-container {
          padding: 24px;
          border-radius: 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          height: 100%;
          position: relative;
          overflow: hidden;
        }
        .score-header {
          display: flex;
          justify-content: space-between;
          width: 100%;
          align-items: center;
        }
        .header-left {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 700;
          font-size: 0.85rem;
        }
        .trust-badge {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          padding: 4px 10px;
          border-radius: 100px;
          font-size: 0.65rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .gauge-wrapper {
          position: relative;
          width: 160px;
          height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .gauge-svg {
          transform: rotate(-90deg);
          width: 100%;
          height: 100%;
        }
        .gauge-bg {
          fill: none;
          stroke: rgba(255, 62, 62, 0.05);
          stroke-width: 6;
        }
        .gauge-fill {
          fill: none;
          stroke: #ff3e3e;
          stroke-width: 6;
          stroke-linecap: round;
          filter: drop-shadow(0 0 5px #ff3e3e);
        }
        .score-content {
          position: absolute;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .score-number {
          font-size: 2.5rem;
          font-weight: 900;
          line-height: 1;
        }
        .score-label {
          font-size: 0.65rem;
          color: #525252;
          letter-spacing: 2px;
          margin-top: 4px;
        }
        .score-footer {
          width: 100%;
          text-align: center;
        }
        .score-footer p {
          font-size: 0.75rem;
          color: #a3a3a3;
          margin-bottom: 12px;
        }
        .power-bar {
          height: 4px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          width: 100%;
          overflow: hidden;
        }
        .power-fill {
          height: 100%;
          background: #ff3e3e;
          box-shadow: 0 0 10px #ff3e3e;
        }
        .text-red { color: #ff3e3e; }
      `}</style>
    </div>
  );
}
