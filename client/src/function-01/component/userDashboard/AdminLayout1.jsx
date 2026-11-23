
import React, { useState } from "react";
import SideBar1 from "./sideBar1";
import StarryBackground from "../StarryBackground";
import { motion } from "framer-motion";

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="h-screen w-screen bg-transparent text-white relative overflow-hidden flex font-sans">

      {/* ===== EXISTING ANIMATED PARTICLE BACKGROUND ===== */}
      <StarryBackground />

      {/* ===== ANIMATED BLUE GLOW ORB ===== */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.22, 0.34, 0.22],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="fixed w-[600px] h-[600px] bg-blue-500/20 blur-[160px] rounded-full top-[-200px] left-[-200px] pointer-events-none z-0"
      />

      {/* ===== ANIMATED GREEN GLOW ORB ===== */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.22, 0.36, 0.22],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="fixed w-[600px] h-[600px] bg-green-400/20 blur-[160px] rounded-full bottom-[-200px] right-[-200px] pointer-events-none z-0"
      />

      {/* ===== SIDEBAR ===== */}
      <div className="relative z-10 shrink-0">
        <SideBar1
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
      </div>

      {/* ===== MAIN DASHBOARD CONTENT ===== */}
      <main className="min-h-0 min-w-0 flex-1 h-screen overflow-y-auto overscroll-contain p-8 relative z-10">

        {/* Your dashboard page renders here */}
        {children}

      </main>

    </div>
  );
}
