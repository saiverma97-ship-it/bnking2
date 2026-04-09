"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface AuthProps {
  onLogin: () => void;
}

export default function Auth({ onLogin }: AuthProps) {
  const [pin, setPin] = useState(["", "", "", ""]);
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const handleCharChange = (val: string, index: number) => {
    if (val.length > 1) val = val[0];
    const newPin = [...pin];
    newPin[index] = val;
    setPin(newPin);

    if (val && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.every((digit) => digit !== "")) {
      onLogin();
    }
  };

  return (
    <div className="auth-wrapper">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="auth-container"
      >
        <div className="brand">
          <div className="logo">CT</div>
          <h1>Crimson<span>Trust</span></h1>
        </div>
        
        <div className="auth-card glass">
          <div className="auth-header">
            <h2>Welcome Back</h2>
            <p>Enter your 4-digit PIN to access vault</p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="pin-group">
              {pin.map((digit, i) => (
                <input
                  key={i}
                  ref={inputRefs[i]}
                  type="password"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleCharChange(e.target.value, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className="pin-input"
                  autoFocus={i === 0}
                />
              ))}
            </div>
            <button type="submit" className="btn btn-primary btn-full">
              Unlock Securely
            </button>
          </form>
          
          <div className="auth-footer">
            <span className="text-dim">Forgot PIN?</span>
            <span className="divider">|</span>
            <span className="text-dim">Support</span>
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .auth-wrapper {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at 70% 20%, rgba(255, 62, 62, 0.05) 0%, transparent 40%),
                      radial-gradient(circle at 20% 80%, rgba(255, 62, 62, 0.03) 0%, transparent 40%);
        }
        .auth-container {
          width: 100%;
          max-width: 420px;
          text-align: center;
        }
        .brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 40px;
        }
        .logo {
          width: 50px;
          height: 50px;
          background: #ff3e3e;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 8px 25px rgba(255, 62, 62, 0.4);
        }
        .brand h1 {
          font-size: 2rem;
          font-weight: 700;
          letter-spacing: -1px;
        }
        .brand span {
          color: #ff3e3e;
          font-weight: 300;
        }
        .auth-card {
          padding: 48px;
          border-radius: 32px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }
        .auth-header h2 {
          font-size: 1.75rem;
          margin-bottom: 8px;
        }
        .auth-header p {
          color: #a3a3a3;
          font-size: 0.95rem;
          margin-bottom: 32px;
        }
        .pin-group {
          display: flex;
          justify-content: center;
          gap: 16px;
          margin-bottom: 32px;
        }
        .pin-input {
          width: 60px;
          height: 72px;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          text-align: center;
          font-size: 2rem;
          color: #ff3e3e;
          transition: all 0.2s;
        }
        .pin-input:focus {
          border-color: #ff3e3e;
          outline: none;
          background: rgba(255, 62, 62, 0.05);
          box-shadow: 0 0 15px rgba(255, 62, 62, 0.2);
        }
        .btn-full {
          width: 100%;
          padding: 16px;
        }
        .auth-footer {
          margin-top: 32px;
          display: flex;
          justify-content: center;
          gap: 16px;
          font-size: 0.85rem;
        }
        .divider { color: rgba(255, 255, 255, 0.1); }
        .text-dim:hover { color: #ff3e3e; cursor: pointer; }
      `}</style>
    </div>
  );
}
