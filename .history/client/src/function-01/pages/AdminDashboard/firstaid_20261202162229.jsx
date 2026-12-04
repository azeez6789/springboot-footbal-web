import { useState, useEffect } from "react";
import { getAllFirstAidApplications } from "../../../common/services/userService";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../component/AdminDashboard/AdminLayout";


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

        <div className="fixed w-[600px] h-[600px] bg-blue-500/20 blur-[160px] rounded-full top-[-200px] left-[-200px] pointer-events-none z-0" />
        <div className="fixed w-[600px] h-[600px] bg-green-400/20 blur-[180px] rounded-full bottom-[-200px] right-[-200px] pointer-events-none z-0" />


      <h1 className="text-2xl font-bold">
        Medical Applications
      </h1>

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