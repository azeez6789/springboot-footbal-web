
import React, { useState, useEffect, useRef } from "react";
import {
  User,
  Search,
  Mail,
  GraduationCap,
  Activity,
  Calendar,
  FileText,
} from "lucide-react";

import Logo from "../../../common/assets/opt3.png";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../component/AdminDashboard/AdminLayout";
import { getAllFirstAidApplications } from "../../../common/services/userService";

// Animated Background
const StarryBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const particles = [];
    const particleCount = Math.floor((width * height) / 10000);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.3,
      });
    }

    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle =
              `rgba(37, 99, 235, ${(1 - dist / 110) * 0.25})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default function MedicalDashboard() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  // Fetch Medical Applications
  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getAllFirstAidApplications();

      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching applications:", err);
      setError("Failed to load medical applications.");
    } finally {
      setLoading(false);
    }
  };

  // Search Applications
  const filtered = applications.filter((item) =>
    [
      item.fullName,
      item.universityId,
      item.universityEmail,
      item.injuryPart,
    ].some((value) =>
      value?.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <AdminLayout>
      <div className="border border-green-500 backdrop-blur-xl rounded-2xl p-6 md:p-8 text-white w-full relative overflow-hidden">

        {/* BACKGROUND */}
        <StarryBackground />

        <div className="fixed w-[600px] h-[600px] bg-blue-500/20 blur-[160px] rounded-full top-[-200px] left-[-200px] pointer-events-none z-0" />

        <div className="fixed w-[600px] h-[600px] bg-green-400/20 blur-[180px] rounded-full bottom-[-200px] right-[-200px] pointer-events-none z-0" />

        {/* HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-6 relative z-10">

          <div className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img
              src={Logo}
              alt="SLIIT Logo"
              className="w-10 h-10 object-contain"
            />

            <h1 className="font-bold tracking-wider text-sm md:text-base">
              SLIIT FOOTBALL
            </h1>
          </div>

          <nav className="hidden md:flex gap-6 text-white/70 text-sm font-medium">
            <button onClick={() => navigate("/home")}
              className="hover:text-white">
              Home
            </button>

            <button className="text-blue-400 font-semibold">
              Medical Requests
            </button>

            <button onClick={() => navigate("/pages/event")}
              className="hover:text-white">
              Events
            </button>
          </nav>

          <div className="flex gap-3 text-sm font-medium">
            <button
              onClick={() => navigate("/component/login")}
              className="px-4 py-2 bg-white/10 hover:bg-white/15 rounded-xl"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/component/register")}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-green-400 text-black rounded-xl"
            >
              Join
            </button>
          </div>
        </div>

        {/* TITLE */}
        <div className="flex justify-between items-start mb-6 relative z-10">

          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Medical Applications
            </h1>

            <p className="text-white/50 text-sm mt-1">
              Manage and view player first aid applications.
            </p>
          </div>

          <span className="text-xs bg-white/5 border border-white/10 px-3 py-2 rounded-lg text-white/70">
            Total Applications: {applications.length}
          </span>

        </div>

        {/* SEARCH */}
        <div className="relative mb-8 z-10">

          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
            size={18}
          />

          <input
            type="text"
            placeholder="Search by name, university ID, email or injury..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-white/40 outline-none focus:border-blue-400/50"
          />

        </div>

        {/* LOADING */}
        {loading && (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-white/50 relative z-10">

            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />

            <span className="text-xs tracking-widest uppercase">
              Loading Medical Applications...
            </span>

          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-center text-red-400 relative z-10">
            {error}
          </div>
        )}

        {/* MEDICAL CARDS */}
        {!loading && !error && (

          filtered.length === 0 ? (

            <div className="text-center py-20 border border-white/10 rounded-2xl relative z-10">

              <Activity size={35} className="mx-auto mb-3 text-white/30" />

              <p className="text-white/40 italic text-sm">
                No medical applications found.
              </p>

            </div>

          ) : (

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">

              {filtered.map((item) => (

                <div
                  key={item.id}
                  className="bg-white/5 border border-green-500/60 rounded-2xl p-6 text-white w-full hover:bg-white/10 transition-all duration-300"
                >

                  {/* CARD HEADER */}
                  <div className="flex items-center gap-4 mb-6">

                    <div className="w-14 h-14 rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300">
                      <User size={28} />
                    </div>

                    <div className="min-w-0">

                      <h3 className="font-bold text-lg text-white leading-tight">
                        {item.fullName || "Unknown Player"}
                      </h3>

                      <p className="text-xs text-white/50 mt-1">
                        University ID: {item.universityId || "-"}
                      </p>

                      <span className="inline-block mt-2 px-2.5 py-1 rounded-md bg-blue-600/30 border border-blue-500/40 text-[10px] font-semibold text-blue-300 uppercase">
                        Medical Request
                      </span>

                    </div>

                  </div>

                  {/* EMAIL */}
                  <div className="flex items-center gap-2 mb-4 text-xs">

                    <Mail size={15} className="text-blue-400 shrink-0" />

                    <span className="text-white/70 break-all">
                      {item.universityEmail || "-"}
                    </span>

                  </div>

                  {/* FACULTY */}
                  <div className="flex items-center gap-2 mb-4 text-xs">

                    <GraduationCap size={16} className="text-green-400 shrink-0" />

                    <span className="text-white/70">
                      {item.facultyId || "-"}
                    </span>

                  </div>

                  {/* INJURY DETAILS */}
                  <div className="grid grid-cols-2 gap-4 text-xs mb-5">

                    <div>
                      <span className="text-white/40 block mb-1">
                        Injury Part
                      </span>

                      <span className="font-semibold text-white text-sm">
                        {item.injuryPart || "-"}
                      </span>
                    </div>

                    <div>
                      <span className="text-white/40 block mb-1">
                        Player Position
                      </span>

                      <span className="font-semibold text-white text-sm">
                        {item.playerPosition || "-"}
                      </span>
                    </div>

                    <div>
                      <span className="text-white/40 block mb-1">
                        Age
                      </span>

                      <span className="font-semibold text-white text-sm">
                        {item.age ?? "-"}
                      </span>
                    </div>

                    <div>
                      <span className="text-white/40 block mb-1">
                        Jersey Number
                      </span>

                      <span className="font-semibold text-white text-sm">
                        {item.jerseyNumber ?? "-"}
                      </span>
                    </div>

                  </div>

                  {/* DESCRIPTION */}
                  <div className="mb-5">

                    <span className="text-white/40 text-xs block mb-2">
                      Injury Description
                    </span>

                    <div className="border border-green-500/40 rounded-xl p-3 text-xs text-white/70 min-h-[65px] break-words">
                      {item.bio || "No description provided."}
                    </div>

                  </div>

                  {/* MEDICAL REPORT */}
                  {item.medicalReport && (
                    <div className="flex items-center gap-2 text-xs text-blue-300 mb-3">
                      <FileText size={15} />
                      Medical Report Available
                    </div>
                  )}

                  {/* FOOTER */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-4">

                    <span className="text-[10px] text-white/40 uppercase tracking-wider">
                      First Aid Application
                    </span>

                    <span className="text-xs text-green-400 flex items-center gap-1">
                      <Activity size={13} />
                      Submitted
                    </span>

                  </div>

                </div>

              ))}

            </div>
          )
        )}

      </div>
    </AdminLayout>
  );
}
