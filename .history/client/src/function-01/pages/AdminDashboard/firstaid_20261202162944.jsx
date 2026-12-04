import { useState, useEffect } from "react";
import { getAllFirstAidApplications } from "../../../common/services/userService";
import { useNavigate } from "react-router-dom";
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
    <AdminLayout>
      {/* this is for outline bog card border all inside this */}
        <div className="border border-green-500 backdrop-blur-xl rounded-2xl p-6 md:p-8 text-white w-full relative overflow-hidden">

{/* this are for the background blur circle */}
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



      {applications.map((item) => (
        <div
          key={item.id}
          className="bg-white/10 border border-white/20 rounded-xl p-5 mt-4"
        >

          <h2>{item.fullName}</h2>

          <p>University ID: {item.universityId}</p>

          <p>Email: {item.universityEmail}</p>

          <p>Faculty: {item.facultyId}</p>

          <p>Injury Part: {item.injuryPart}</p>

          <p>Player Position: {item.playerPosition}</p>

          <p>Age: {item.age}</p>

          <p>Description: {item.bio}</p>

        </div>
      ))}

    </div>
    </AdminLayout>
  );
}