import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/opt3.png";
import StarryBackground from '../../function-01/component/StarryBackground';


// Interactive Particle Constellation Canvas Component

export default function TicketPage() {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([
    {
      id: 1,
      question: "How can I join SLIIT Football team?",
      answer: "You can join through official trials announced on the Events page.",
      status: "Answered",
    },
    {
      id: 2,
      question: "When is the next tournament?",
      answer: "Next tournament starts in July 2026 at main ground.",
      status: "Answered",
    },
  ]);

  const [form, setForm] = useState({ question: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitTicket = (e) => {
    e.preventDefault();

    if (!form.question.trim()) return;

    const newTicket = {
      id: tickets.length + 1,
      question: form.question,
      answer: "Pending response from admin...",
      status: "Pending",
    };

    setTickets([newTicket, ...tickets]);
    setForm({ question: "" });
  };

  return (
    <div className="min-h-screen bg-transparent text-white overflow-y-auto relative">

      {/* ================= CONNECTED STARS CANVAS BACKGROUND ================= */}
      <StarryBackground />

      {/* ================= BACKGROUND GLOW ORBS ================= */}
      <div className="fixed w-[600px] h-[600px] bg-blue-500/20 blur-[160px] rounded-full top-[-200px] left-[-200px] pointer-events-none z-0" />
      <div className="fixed w-[600px] h-[600px] bg-green-400/20 blur-[180px] rounded-full bottom-[-200px] right-[-200px] pointer-events-none z-0" />

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50  backdrop-blur-xl border bg-green-500/10 border-green-500/30">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center py-4">

          <div className="flex items-center gap-3">
            <img src={Logo} alt="SLIIT Logo" className="w-10 h-10 object-contain" />
            <h1 className="font-bold tracking-wider text-sm md:text-base">SLIIT FOOTBALL SUPPORT</h1>
          </div>

          <nav className="hidden md:flex gap-6 text-white/70 text-sm font-medium">
            <button onClick={() => navigate("/")} className="hover:text-white transition-colors">Home</button>
            <button onClick={() => navigate("/pages/tournament")} className="hover:text-white transition-colors">Tournaments</button>
            <button onClick={() => navigate("/pages/event")} className="hover:text-white transition-colors">Events</button>
            <button onClick={() => navigate("/pages/ticket")} className="hover:text-white transition-colors">Tickets</button>
            <button onClick={() => navigate("/component/about")} className="hover:text-white transition-colors">About</button>
          </nav>

          <div className="flex gap-3 text-sm font-medium">
            <button onClick={() => navigate("/component/login")} className="px-4 py-2 bg-white/10 hover:bg-white/15 transition-all rounded-xl">
              Login
            </button>
            <button onClick={() => navigate("/component/register")} className="px-4 py-2 bg-gradient-to-r from-blue-500 to-green-400 text-black font-bold rounded-xl hover:opacity-90 transition-all">
              Join
            </button>
          </div>

        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="text-center py-20 px-6 relative z-10">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-green-300 text-transparent bg-clip-text">
          SLIIT Football Support Center
        </h1>
        <p className="text-white/60 mt-4 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Ask questions about tournaments, teams, schedules, and football activities. Our team will respond quickly.
        </p>
      </section>

      {/* ================= ASK QUESTION BOX ================= */}
      <section className="max-w-4xl mx-auto px-6 relative z-10">

        <div className="border bg-green-500/10 border-green-500/30 backdrop-blur-xl rounded-2xl p-6 shadow-2xl">

          <h2 className="text-xl font-bold mb-4">Submit Your Question</h2>

          <form onSubmit={submitTicket} className="flex flex-col gap-4">

            <textarea
              name="question"
              value={form.question}
              onChange={handleChange}
              placeholder="Type your question about SLIIT Football..."
              className="w-full h-32 p-4 rounded-xl border bg-green-500/10 border-green-500/30 text-white placeholder-white/30 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
            />

            <button
              type="submit"
              className="py-3 bg-gradient-to-r from-blue-500 to-green-400 text-black font-bold uppercase tracking-wider text-xs rounded-xl shadow-lg hover:opacity-90 active:scale-[0.99] transition-all"
            >
              Submit Ticket
            </button>

          </form>

        </div>

      </section>

      {/* ================= TICKET LIST ================= */}
      <section className="max-w-6xl mx-auto px-6 py-16 relative z-10">

        <h2 className="text-2xl font-bold mb-6">Your Tickets</h2>

        <div className="grid md:grid-cols-2 gap-6">

          {tickets.map((t) => (
            <div
              key={t.id}
              className="border bg-green-500/10 border-green-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-lg flex flex-col justify-between"
            >

              <div>
                <h3 className="font-bold text-lg">{t.question}</h3>

                <p className="text-white/60 mt-3 text-sm leading-relaxed">
                  {t.answer}
                </p>
              </div>

              <div className="mt-6 flex justify-between items-center pt-4 border-t border-white/5">

                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    t.status === "Answered"
                      ? "bg-green-500/20 text-green-300 border border-green-500/30"
                      : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                  }`}
                >
                  {t.status}
                </span>

                <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
                  View Details
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* ================= FAQ ================= */}
      <section className="max-w-5xl mx-auto px-6 py-20 relative z-10">

        <h2 className="text-3xl font-bold text-center mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="p-5 border bg-green-500/10 border-green-500/30 rounded-xl backdrop-blur-xl  transition-all"
            >
              <h3 className="font-bold text-base">General Question {i + 1}</h3>
              <p className="text-white/60 text-sm mt-2 leading-relaxed">
                Information about SLIIT football tournaments, events, rules, and participation.
              </p>
            </div>
          ))}
        </div>

      </section>

      {/* ================= FOOTER ================= */}
      <footer className="text-center py-8 border-t bg-green-500/10 border-green-500/30 text-white/50 text-xs relative z-10 backdrop-blur-xl">
        © 2026 SLIIT Football Support System. All Rights Reserved.
      </footer>

    </div>
  );
}