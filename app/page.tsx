"use client";

import { useState, useEffect } from "react";
import Auth from "@/components/Auth";
import Dashboard from "@/components/Dashboard";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingText, setLoadingText] = useState("Initializing Secure Vault...");

  useEffect(() => {
    const sequence = async () => {
      await new Promise(r => setTimeout(r, 1500));
      setLoadingText("Verifying Encrypted Handshake...");
      await new Promise(r => setTimeout(r, 1500));
      setLoadingText("Biometric Scan Protocol...");
      await new Promise(r => setTimeout(r, 1200));
      setIsLoading(false);
    };
    sequence();
  }, []);

  return (
    <main>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div 
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="loading-screen"
          >
            <div className="loader-content">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="logo-luxury"
              >
                CT
                <div className="glimmer"></div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="brand-reveal"
              >
                <h1>Crimson<span>Trust</span></h1>
                <p className="loading-status">{loadingText}</p>
              </motion.div>

              <div className="scan-line-container">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: "100%" }}
                  transition={{ duration: 4 }}
                  className="scan-progress"
                />
              </div>
            </div>

            <style jsx>{`
              .loading-screen {
                height: 100vh;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                background: #000;
                overflow: hidden;
              }
              .loader-content {
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 40px;
              }
              .logo-luxury {
                width: 100px;
                height: 100px;
                background: linear-gradient(135deg, #ff3e3e 0%, #a50000 100%);
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 2.5rem;
                font-weight: 800;
                border-radius: 24px;
                position: relative;
                box-shadow: 0 0 60px rgba(255, 62, 62, 0.3);
              }
              .glimmer {
                position: absolute;
                top: -100%;
                left: -100%;
                width: 300%;
                height: 300%;
                background: linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%);
                animation: glimmer-roll 3s infinite;
              }
              @keyframes glimmer-roll {
                0% { transform: translate(-20%, -20%) rotate(0deg); }
                100% { transform: translate(20%, 20%) rotate(45deg); }
              }
              .brand-reveal h1 {
                font-size: 2.5rem;
                letter-spacing: 4px;
                font-weight: 700;
                margin-bottom: 12px;
                text-transform: uppercase;
              }
              .brand-reveal span { color: #ff3e3e; font-weight: 300; }
              .loading-status {
                color: #525252;
                font-size: 0.8rem;
                letter-spacing: 2px;
                text-transform: uppercase;
              }
              .scan-line-container {
                width: 250px;
                height: 2px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 10px;
                overflow: hidden;
              }
              .scan-progress {
                width: 100%;
                background: #ff3e3e;
                box-shadow: 0 0 15px #ff3e3e;
              }
            `}</style>
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {!isAuthenticated ? (
              <Auth onLogin={() => setIsAuthenticated(true)} />
            ) : (
              <Dashboard onLogout={() => setIsAuthenticated(false)} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
