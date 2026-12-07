import { useState, useEffect } from "react";
import { getAllFirstAidApplications } from "../../../common/services/userService";
import { useNavigate } from "react-router-dom";
<<<<<<< HEAD
import Logo from "../../assets/opt3.png";
import Animnlayout from "../../component/AdminDashboard/AdminLayout";
import  Animation from "../../component/StarryBackground";
import { getAllTournaments, deleteTournament } from "../../services/tournamentService";
=======
import AdminLayout from "../../component/AdminDashboard/AdminLayout";
import Logo from "../../../common/assets/opt3.png";
import {
  User,
  Search,
  Mail,
  GraduationCap,
  Activity,
  Calendar,
  FileText,
} from "lucide-react";

export default function MedicalDashboard() {
>>>>>>> arafan_feature

  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {

       setLoading(true);
      setError(null);

      const data = await getAllFirstAidApplications();
      setApplications(data);// Set the fetched applications to state
    } catch (error) {
      console.error("Error fetching applications:", error);
       setError("Failed to load medical applications.");
    } finally {
      setLoading(false);
    }
  };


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
<<<<<<< HEAD
    <Animnlayout>
      <div className="min-h-screen bg-transparent text-white overflow-y-auto rounded-2xl relative font-sans">
        
        {/* ================= BACKGROUND CANVAS & ORBS ================= */}
        <StarryBackground />
        <Animation /> 
=======
    <AdminLayout>
      {/* this is for outline bog card border all inside this */}
        <div className="border border-green-500 backdrop-blur-xl rounded-2xl p-6 md:p-8 text-white w-full relative overflow-hidden">

{/* this are for the background blur circle */}
>>>>>>> arafan_feature
        <div className="fixed w-[600px] h-[600px] bg-blue-500/20 blur-[160px] rounded-full top-[-200px] left-[-200px] pointer-events-none z-0" />
        <div className="fixed w-[600px] h-[600px] bg-green-400/20 blur-[180px] rounded-full bottom-[-200px] right-[-200px] pointer-events-none z-0" />


<<<<<<< HEAD
            <nav className="hidden md:flex  font-bold flex-1 justify-center gap-20 text-white/70 text-l">
              <button onClick={() => navigate("/")} className="hover:text-white transition-colors">Home</button>
              <button onClick={() => navigate("/pages/tournament")} className="hover:text-white transition-colors">Tournaments</button>
              <button onClick={() => navigate("/pages/event")} className="hover:text-white transition-colors">Events</button>
              <button onClick={() => navigate("/pages/ticket")} className="hover:text-white transition-colors">Ticket</button>
              <button onClick={() => navigate("/component/about")} className="hover:text-white transition-colors">About</button>
            </nav>

            
          </div>
        </header>
=======
          {/* HEADER */}
          <header className="sticky top-0 z-50 mb-15    ">
                                    <div className="max-w-7xl mx-auto px-6 flex justify-between items-center py-4">
                                      <div className="flex items-center gap-3">
                                        <img src={Logo} alt="SLIIT Logo" className="w-10 h-10 object-contain" />
                                        <h1 className="font-bold tracking-wider text-sm md:text-base">SLIIT FOOTBALL</h1>
                                      </div>
                          
                                      <nav className="hidden md:flex gap-6 text-white/70 text-sm font-medium">
                                        <button onClick={() => navigate("/")} className="hover:text-white transition-colors">Home</button>
                                        <button onClick={() => navigate("/pages/tournament")} className="hover:text-white transition-colors">Tournaments</button>
                                        <button onClick={() => navigate("/pages/event")} className="hover:text-white transition-colors">Events</button>
                                        <button onClick={() => navigate("/pages/ticket")} className="hover:text-white transition-colors">Ticket</button>
                                        <button onClick={() => navigate("/component/about")} className="hover:text-white transition-colors">About</button>
                                      </nav>
                          
                                      <div className="flex gap-3 text-sm font-medium">
                                        <button onClick={() => navigate("/component/login")} className="px-4 py-2 bg-white/15 hover:bg-white/20 transition-all rounded-xl">Login</button>
                                        <button onClick={() => navigate("/component/register")} className="px-4 py-2 bg-gradient-to-r from-blue-500 to-green-400 text-black font-bold rounded-xl hover:opacity-90 transition-all">Join</button>
                                      </div>
                                    </div>
                                  </header>   

>>>>>>> arafan_feature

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

{/* here applications.length is used to display the total number of applications */}
          <span className="text-xs bg-white/5 border border-white/10 px-3 py-2 rounded-lg text-white/70">
            Total Applications: {applications.length}
          </span>

        </div>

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
        
                    </div>) : (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">




     {filtered.map((item) => (
     
                     <div
                       key={item.id}
                       className=" border border-green-500/60 rounded-2xl p-6 text-white w-full transition-all duration-300"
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