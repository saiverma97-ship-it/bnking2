"use client";

import { motion } from "framer-motion";
import { Cpu, Wifi, Nfc } from "lucide-react";

export default function VirtualCard() {
  return (
    <motion.div 
      className="card-3d-wrapper"
      initial={{ rotateY: -20, rotateX: 10, opacity: 0 }}
      animate={{ rotateY: 0, rotateX: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="premium-card">
        {/* Holographic Overlays */}
        <div className="hologram-shine"></div>
        <div className="glass-reflection"></div>
        
        <div className="card-top">
          <div className="bank-info">
            <div className="chip-icon">CT</div>
            <span className="card-brand-name">Crimson Trust</span>
          </div>
          <Nfc size={24} className="text-muted" opacity={0.6} />
        </div>

        <div className="card-middle">
          <div className="metallic-chip">
            <div className="chip-lines"></div>
            <Cpu size={24} strokeWidth={1.5} />
          </div>
          <div className="contactless">
            <Wifi size={20} style={{ transform: 'rotate(90deg)' }} />
          </div>
        </div>

        <div className="card-details">
          <div className="card-number-large">
            <span>4290</span>
            <span>8812</span>
            <span>9001</span>
            <span>0211</span>
          </div>
          
          <div className="card-meta-row">
            <div className="meta-group">
              <span className="meta-label">CARD HOLDER</span>
              <span className="meta-value">SAI VERMA</span>
            </div>
            <div className="meta-group">
              <span className="meta-label">EXPIRES</span>
              <span className="meta-value">01/29</span>
            </div>
            <div className="card-network">
              <div className="visa-logo">VISA</div>
              <span className="infinite-label">INFINITE</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .card-3d-wrapper {
          perspective: 1000px;
          margin: 0 auto;
        }
        .premium-card {
          width: 480px;
          height: 300px;
          background: linear-gradient(135deg, #1a1a1a 0%, #000 100%);
          border-radius: 24px;
          position: relative;
          padding: 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: white;
          box-shadow: 
            0 20px 50px rgba(0,0,0,0.8),
            inset 0 0 0 1px rgba(255,255,255,0.05);
          overflow: hidden;
          border: 1px solid rgba(255, 62, 62, 0.1);
        }
        
        .hologram-shine {
          position: absolute;
          top: -150%;
          left: -150%;
          width: 300%;
          height: 300%;
          background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 60%);
          transform: rotate(45deg);
          animation: shine 8s infinite linear;
          pointer-events: none;
        }

        @keyframes shine {
          0% { transform: translate(-10%, -10%) rotate(45deg); }
          50% { transform: translate(10%, 10%) rotate(45deg); }
          100% { transform: translate(-10%, -10%) rotate(45deg); }
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .bank-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .chip-icon {
          width: 32px;
          height: 32px;
          background: #ff3e3e;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.8rem;
        }
        .card-brand-name {
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .card-middle {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .metallic-chip {
          width: 55px;
          height: 42px;
          background: linear-gradient(135deg, #d4af37 0%, #f9f295 50%, #d4af37 100%);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(0,0,0,0.3);
          position: relative;
          box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
        }
        .chip-lines {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: inherit;
        }

        .card-number-large {
          display: flex;
          gap: 24px;
          font-size: 1.6rem;
          font-family: 'JetBrains Mono', monospace;
          letter-spacing: 2px;
          margin-bottom: 32px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.5);
          color: #e0e0e0;
        }

        .card-meta-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }
        .meta-group {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .meta-label {
          font-size: 0.6rem;
          color: #666;
          letter-spacing: 1.5px;
        }
        .meta-value {
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 1px;
        }

        .visa-logo {
          font-size: 1.5rem;
          font-weight: 900;
          font-style: italic;
          color: white;
          line-height: 1;
        }
        .infinite-label {
          font-size: 0.5rem;
          letter-spacing: 3px;
          color: #ff3e3e;
          display: block;
          text-align: right;
        }
      `}</style>
    </motion.div>
  );
}
