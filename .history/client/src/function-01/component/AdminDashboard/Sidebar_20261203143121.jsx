import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Trophy,
  Calendar,
  Ticket,
  Settings,
  Menu,
  X,
  LogOut,
} from "lucide-react";

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarItems = [
    { label: "Dashboard", icon: LayoutDashboard, route: "/" },
    { label: "Requests", icon: Users, route: "/pages/Regrequest" },
    { label: "Players Profile", icon: Trophy, route: "/pages/playerRequest" },
    { label: "Organize Tournament", icon: Calendar, route: "/pages/tournament" },
    { label: "FirstAid", icon: Ticket, route: "/pages/firstaid" },
    { label: "Settings", icon: Settings, route: "/pages/udash" },
     { label: "Dashboard", icon: LayoutDashboard, route: "gggg" },
    { label: "Requests", icon: Users, route: "gggg" },
    { label: "Players Profile", icon: Trophy, route: "/pages/playerst" },
    { label: "Organize Tournament", icon: Calendar, route: "/pagesent" },
    { label: "FirstAid", icon: Ticket, route: "/pagtaid" },
    { label: "Settings", icon: Settings, route: "/pash" },
     { label: "Dashboard", icon: LayoutDashboard, route: "/" },
    { label: "Requests", icon: Users, route: "/pagesst" },
    { label: "Players Profile", icon: Trophy, route: "/pages/plaest" },
    { label: "Organize Tournament", icon: Calendar, route: "/pagrnament" },
    { label: "FirstAid", icon: Ticket, route: "/pages/faid" },
    { label: "Settings", icon: Settings, route: "/pagdash" },
  ];

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 288 : 80 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="h-screen overflow-hidden bg-gradient-to-b from-[#0f2744] via-[#0b1f38] to-[#07111f] border-r border-[#60a5fa]/25 backdrop-blur-xl p-5 flex flex-col justify-between flex-shrink-0 z-20 relative select-none"
    >
      <div className="flex min-h-0 flex-1 flex-col">
        {/* Header & Toggle Button */}
        <div className="flex items-center justify-between mb-10 overflow-hidden">
          <div className="flex items-center gap-3">
            <AnimatePresence mode="wait">
              {sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className="flex items-center gap-3"
                >
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.05 }}
                    className="p-2 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 shrink-0"
                  >
                    <Trophy className="text-sky-300 w-5 h-5" />
                  </motion.div>
                  <h1 className="text-lg font-bold whitespace-nowrap text-white">
                    Admin Dashboard
                  </h1>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-8 h-8 rounded-full bg-[#10243a]/90 hover:bg-[#1d4ed8] text-white hover:text-white flex items-center justify-center transition-all ml-auto shrink-0"
            aria-label="Toggle Sidebar"
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.button>
        </div>

        {/* Navigation Items */}
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain pr-1">
          {sidebarItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.route;

            return (
              <motion.div
                key={index}
                whileHover={{
                  x: 4,
                  backgroundColor: "rgba(56, 189, 248, 0.16)",
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(item.route)}
                className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-colors ${
                  isActive
                    ? "bg-gradient-to-r from-blue-400/25 to-green-400/20 text-white font-semibold border-l-2 border-sky-400"
                    : "text-white/80"
                }`}
              >
                <Icon className="text-green-300 flex-shrink-0 w-5 h-5" />
                <AnimatePresence mode="wait">
                  {sidebarOpen && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="whitespace-nowrap text-sm"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Logout Button */}
      <div className="mb-4">
        <motion.div
          whileHover={{ x: 4, backgroundColor: "rgba(239, 68, 68, 0.15)" }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/pages/userDash")}
          className="flex items-center gap-4 p-3 rounded-xl text-red-400 cursor-pointer transition-colors"
        >
          <LogOut  className="flex-shrink-0 w-5 h-5" />
          <AnimatePresence mode="wait">
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="whitespace-nowrap text-sm font-semibold"
                onClick = {() => navigate("/home")}
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.aside>
  );
}