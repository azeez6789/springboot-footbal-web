import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/userService";
import Logo from "../assets/opt3.png";
import StarryBackground from '../../function-01/component/StarryBackground';


// Interactive Particle Constellation Canvas Component
 // close for const StarryBackground = () => {  this tag


export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    phoneNumber: "",
    dob: "",
    role: "fan",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const response = await registerUser({
        fullName: formData.fullName,
        username: formData.username,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        dob: formData.dob,
        role: formData.role,
        password: formData.password,
      });

      console.log("Saved User:", response);

      alert("Registration Successful!");
      navigate("/component/login");
    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data.message || "Registration Failed");
      } else {
        alert("Cannot connect to Spring Boot Server");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent text-white relative overflow-hidden py-10 font-sans">

      {/* CONNECTED STARS CANVAS BACKGROUND */}
      <StarryBackground />

      {/* GLOW BACKGROUND ORBS */}
      <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-3xl top-10 left-10 pointer-events-none z-0" />
      <div className="absolute w-72 h-72 bg-green-400/20 rounded-full blur-3xl bottom-10 right-10 pointer-events-none z-0" />

      {/* REGISTER CARD */}
      <div className="w-full max-w-md p-8 rounded-2xl border bg-green-500/10 border-green-500/30 backdrop-blur-xl shadow-2xl z-10 mx-4">

        {/* LOGO */}
        <div className="flex justify-center mb-4">
          <img src={Logo} alt="Logo" className="w-20 h-20 object-contain" />
        </div>

        <h1 className="text-3xl font-bold text-center">
          Create Account
        </h1>

        <p className="text-center text-white/60 text-sm mt-1 mb-6">
          Join SLIIT Football Community
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border bg-green-500/10 border-green-500/30 placeholder-white/30 text-white focus:border-blue-400 focus:bg-white/10 outline-none transition-all text-sm"
            required
          />

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border bg-green-500/10 border-green-500/30 placeholder-white/30 text-white focus:border-green-400 focus:bg-white/10 outline-none transition-all text-sm"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border bg-green-500/10 border-green-500/30 placeholder-white/30 text-white focus:border-blue-400 focus:bg-white/10 outline-none transition-all text-sm"
            required
          />

          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border bg-green-500/10 border-green-500/30 placeholder-white/30 text-white focus:border-green-400 focus:bg-white/10 outline-none transition-all text-sm"
          />

          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border bg-green-500/10 border-green-500/30 text-white focus:border-blue-400 focus:bg-white/10 outline-none transition-all text-sm [color-scheme:dark]"
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border bg-green-500/10 border-green-500/30 text-white focus:border-green-400 focus:bg-white/10 outline-none transition-all text-sm"
          >
            <option value="fan" className="bg-slate-900 text-white">Fan</option>
            <option value="player" className="bg-slate-900 text-white">Player</option>
            <option value="admin" className="bg-slate-900 text-white">Admin</option>
          </select>

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border bg-green-500/10 border-green-500/30 placeholder-white/30 text-white focus:border-blue-400 focus:bg-white/10 outline-none transition-all text-sm"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border bg-green-500/10 border-green-500/30 placeholder-white/30 text-white focus:border-green-400 focus:bg-white/10 outline-none transition-all text-sm"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-bold text-black bg-gradient-to-r from-blue-500 to-green-400 hover:from-blue-600 hover:to-green-500 transition-all shadow-lg active:scale-[0.99] disabled:opacity-50 text-sm mt-2"
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

        <p className="text-center text-white/60 mt-6 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/component/login")}
            className="text-blue-400 cursor-pointer font-semibold hover:text-green-300 transition-colors"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}