import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { User,Mail ,FileUp ,   Shield,	GraduationCap , Building2 , 	HeartPulse  , Trophy ,  Calendar, Hash,Shirt ,  FileText, Upload, ArrowLeft } from "lucide-react";

import Logo from "../../assets/opt3.png";
import Animnlayout from "../../component/userDashboard/AdminLayout1";
import { createFirstAidApplication } from "../../../common/services/userService";
// Interactive Particle Constellation Canvas Component


export default function TournamentPage() {
   const navigate = useNavigate();
   const medicalReportInputRef = useRef(null);

  const [formData, setFormData] = useState({
     bio: "",
     medicalReport: null,
    userId: "",
    fullName: "",
    universityEmail: "",
    universityId: "",
    facultyId: "",
    injuryPart: "",
    playerPosition: "",
    position: "",
    age: "",
    jerseyNumber: "",
    
    });

  
  const [message, setMessage] = useState({ type: "", text: "" });
   const [loading, setLoading] = useState(false);


  



 const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setMessage({ type: "", text: "" });

  try {
    if (
      formData.medicalReport &&
      formData.medicalReport.size > 5 * 1024 * 1024
    ) {
      setMessage({
        type: "error",
        text: "Medical report must not exceed 5 MB.",
      });
      return;
    }

    // Create FormData object
    const dataToSend = new FormData();

    // Append normal form fields
    dataToSend.append("userId", formData.userId);
    dataToSend.append("fullName", formData.fullName);
    dataToSend.append("universityEmail", formData.universityEmail);
    dataToSend.append("universityId", formData.universityId);
    dataToSend.append("facultyId", formData.facultyId);
    dataToSend.append("injuryPart", formData.injuryPart);
    dataToSend.append("playerPosition", formData.playerPosition);
    dataToSend.append("position", formData.position);
    dataToSend.append("age", formData.age);
    dataToSend.append("jerseyNumber", formData.jerseyNumber);
    dataToSend.append("bio", formData.bio);

    // Append medical report if selected
    if (formData.medicalReport) {
      dataToSend.append("medicalReport", formData.medicalReport);
    }

    // API request goes here
    // We will connect your backend service here.

    const result = await createFirstAidApplication(dataToSend);
    console.log("API Response:", result);


    setMessage({
      type: "success",
      text: "Medical request submitted successfully!",
    });

    setFormData({
      bio: "",
      medicalReport: null,
      userId: "",
      fullName: "",
      universityEmail: "",
      universityId: "",
      facultyId: "",
      injuryPart: "",
      playerPosition: "",
      position: "",
      age: "",
      jerseyNumber: "",
    });

    if (medicalReportInputRef.current) {
      medicalReportInputRef.current.value = "";
    }

  } catch (error) {
  console.error("Submission error:", error);
  console.error("Backend response:", error.response?.data);
  console.error("Status:", error.response?.status);

  setMessage({
    type: "error",
    text:
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message
  });


  } finally {
    setLoading(false);
  }
};

 const handleChange = (e) => {
  const { name, value, type, files } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: type === "file" ? files[0] : value,
  }));
};

  // Filter tournaments matching the search query based on tournament name or organizer full name
 

  return (
    <Animnlayout>
      <div className="min-h-screen bg-transparent text-white overflow-y-auto overflow-x-hidden rounded-2xl relative font-sans">
              <div className=" border border-green-500  backdrop-blur-xl rounded-2xl p-6 md:p-8 text-white w-full max-w-full relative overflow-hidden">

        {/* ================= BACKGROUND CANVAS & ORBS ================= */}
        
        <div className="fixed w-[600px] h-[600px] bg-blue-500/20 blur-[160px] rounded-full top-[-200px] left-[-200px] pointer-events-none z-0" />
        <div className="fixed w-[600px] h-[600px] bg-green-400/20 blur-[180px] rounded-full bottom-[-200px] right-[-200px] pointer-events-none z-0" />

        {/* ================= HEADER ================= */}
  <header className="sticky top-0 z-50    ">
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

        
<div className="grid grid-cols-2 lg:grid-cols-4 w-full max-w-7xl mx-auto gap-5 mt-20 mb-5">
  <div className="h-[150px] border rounded-2xl border-green-500 overflow-hidden"> 
      <img src="/aert.png" alt="First Aid" className="w-full h-full object-cover rounded-2xl" />
  </div>

  <div className="h-[150px] bg-white/5 border rounded-2xl border-green-500 overflow-hidden"> 
      <img src="/az1.png" alt="First Aid" className="w-full h-full object-cover rounded-2xl" />
  </div>

    <div className="h-[150px] bg-white/5 border rounded-2xl border-green-500 overflow-hidden"> 
      <img src="/ser.png" alt="First Aid" className="w-full h-full object-cover rounded-2xl" />
  </div>
   <div className="h-[150px] bg-white/5 border rounded-2xl border-green-500 overflow-hidden"> 
      <img src="/aze.png" alt="First Aid" className="w-full h-full object-cover rounded-2xl" />
  </div>

  </div>

        {/* ================= PAGE TITLE & SEARCH BAR ================= */}
        <div className="max-w-7xl mx-auto px-6 pt-10 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">First Aid Management </h2>
              <p className="text-sm text-white/60 mt-1">Apply for first aid assistance at any time.</p>
            </div>
          </div>

        </div>


        <section>

        <div className="max-w-3xl mx-auto w-full px-6 py-12 relative z-10 flex-grow">

        <form onSubmit={handleSubmit} className="border bg-green-500/10 border-green-500  rounded-3xl p-8 backdrop-blur-xl shadow-2xl space-y-6">

        {message.text && (
          <div
            role="alert"
            className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
              message.type === "success"
                ? "border-green-400/40 bg-green-500/15 text-green-200"
                : "border-red-400/40 bg-red-500/15 text-red-200"
            }`}
          >
            {message.text}
          </div>
        )}


<div className="space-y-2 w-full md:col-span-2">
  <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
    <FileUp size={14} className="text-blue-400" />
    Upload Medical Report (Optional)
  </label>

  <input
    type="file"
    ref={medicalReportInputRef}
    name="medicalReport"
    accept=".pdf,.jpg,.jpeg,.png"
    onChange={(e) =>
      setFormData({
        ...formData,
        medicalReport: e.target.files[0]
      })
    }
    className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-sm text-white file:bg-blue-500 file:text-white file:border-0 file:rounded-lg file:px-4 file:py-2 file:mr-4 file:cursor-pointer hover:border-blue-500 transition-all"
  />

  <p className="text-xs text-white/40">
    Supported formats: PDF, JPG, PNG. Please upload your medical certificate or report.
  </p>
</div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                <Hash size={14} className="text-blue-400" /> User ID *
              </label>
              <input
              type = "text"
              name = "userId"
              required
              placeholder = "Enter the your ID"
              value= {formData.userId}
              onChange={handleChange}
              className = "w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
              />
              </div>


            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                <User size={14} className="text-blue-400" /> Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                required
                placeholder="Enterthe full name"
                value = {formData.fullName}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>   


           
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                <Mail size={14} className="text-blue-400" /> University Email *
              </label>
              <input
              type = "email"
              name = "universityEmail"
              required
              placeholder = "Enter your university email"
              value= {formData.universityEmail}
              onChange={handleChange}
              className = "w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
              />
              </div>


                <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                <	GraduationCap size={14} className="text-blue-400" /> University ID *
              </label>
              <input
              type = "number"
              name = "universityId"
              required
              placeholder = "Enter your university ID"
              value= {formData.universityId}
              onChange={handleChange}
              className = "w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
              />
              </div>




              <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                <Building2 size={14} className="text-blue-400" /> Faculty *
              </label>
              <select
              name = "facultyId"
              required
              placeholder = "Enter the current faculty"
              value= {formData.facultyId}
              onChange={handleChange}
              className = "w-full bg-slate-800  border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
              >

              <option value="" disabled className="text-blue/30">Select Faculty...</option>
                <option value="Faculty of Computing">Faculty of Computing</option>
                <option value="Faculty of Engineering">Faculty of Engineering</option> 
                <option value="Faculty of Business">Faculty of Business</option>
                <option value="Faculty of Humanities and Sciences">Faculty of Humanities and Sciences</option>
                <option value="Faculty of Graduate Studies">Faculty of Graduate Studies</option>
              </select>
              </div>


             


              <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                <HeartPulse size={14} className="text-blue-400" /> Injury part *
              </label>
              <select
              name = "injuryPart"
              required
              placeholder = "Enter the injury part"
              value= {formData.injuryPart}
              onChange={handleChange}
              className = "w-full bg-slate-800  border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
              >
                <option value="" disabled className="text-blue/30">Select Injury Part...</option>
                <option value="Head">Head</option>
                <option value="Neck">Neck</option>
                <option value="Shoulder">Shoulder</option>
                <option value="Arm">Arm</option>
                <option value="Elbow">Elbow</option>
                <option value="Wrist">Wrist</option>
                <option value="Hand">Hand</option>
                <option value="Back">Back</option>
                <option value="Hip">Hip</option>
                <option value="Thigh">Thigh</option>
                <option value="Knee">Knee</option>
                <option value="Ankle">Ankle</option>
                <option value="Foot">Foot</option>
                <option value="Other">Other</option>
              </select>  
              </div>


              <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                <Shield size={14} className="text-blue-400" /> Player Position *
              </label>
              <select
              name = "playerPosition"
              required
              placeholder = "Enter the player's position"
              value= {formData.playerPosition}
              onChange={handleChange}
              className = "w-full  bg-slate-800  border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
              >
                <option value="" disabled className="text-blue/30">Select Player Position...</option>
                <option value="Goalkeeper">Goalkeeper</option>
                <option value="Defender">Defender</option>
                <option value="Midfielder">Midfielder</option>
                <option value="Forward">Forward</option>
              </select>
            </div>




              <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                <Trophy size={14} className="text-blue-400" /> Field Position *
              </label>
              <select
                name="position"
                required
                value={formData.position}
                onChange={handleChange}
                className="w-full  bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              >
                <option value="" disabled className="text-blue/30">Select Field Position...</option>
                <option value="Goalkeeper">Captan</option>
                <option value="Defender">Vice Captan</option>
                <option value="Midfielder">player</option>
                <option value="Forward">Former Captan</option>
              </select>
            </div>



             <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                <Calendar size={14} className="text-blue-400" /> Player Age *
              </label>
              <input
                type="number"
                name="age"
                required
                min="15"
                max="50"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
                className="w-full bg-slate-80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>
              


              <div className="space-y-2">
                          <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                            <Shirt size={14} className="text-blue-400" /> Jersey Number (Optional)
                          </label>
                          <input
                            type="text"
                            name="jerseyNumber"
                            placeholder="e.g., 10 or 07"
                            value={formData.jerseyNumber}
                            onChange={handleChange}
                            className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
                          />
                        </div>

            <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
              <FileText size={14} className="text-blue-400" /> Describe about injury or playing career (Optional)
            </label>
            <textarea
              name="bio"
              rows="4"
              placeholder="Write a brief overview of your playing career, strong foot, or milestones..."
              value={formData.bio}
              onChange={handleChange}
              className="w-full md:col-span-2 min-h-[180px] bg-slate-800 border border-white/10 rounded-xl px-10 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none leading-relaxed"
            />
          </div> 

          
 <div className="space-y-2 flex items-center justify-center col-span-full">
 <button
  type="submit"
  disabled={loading}
  className="mt-4 mx-auto block py-3.5 px-8 bg-gradient-to-r from-blue-500 to-green-400 text-black font-bold uppercase tracking-widest text-xs rounded-xl shadow-lg hover:opacity-90 disabled:opacity-50 transition-all duration-300 transform active:scale-[0.99]"
>
  {loading ? "Saving to Database..." : "Register Profile Data"}
</button>  
</div>        
         </div>    
          </form>
          </div>
        </section>

      
      

        {/* ================= FOOTER ================= */}
       <div className=" w-full overflow-x-hidden">
  <footer className="text-center py-8 border-t border-green-500 text-xs relative z-10 bg-white/5 backdrop-blur-xl">
    © 2026 SLIIT Football Tournament System. All Rights Reserved.
  </footer>
</div>
</div>
      </div>
    </Animnlayout>
  );
}
