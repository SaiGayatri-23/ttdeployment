import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

const DEPT_CONFIG = {
  "Computer Science":        { icon: "💻", bg: "#1e1b4b, #4338ca" },
  "Information Technology":  { icon: "🖥️", bg: "#2e1065, #7c3aed" },
  "Electronics":               { icon: "📡", bg: "#0c4a6e, #0284c7" },
  "Electrical":              { icon: "⚡", bg: "#451a03, #d97706" },
  "Mechanical":              { icon: "⚙️", bg: "#052e16, #059669" },
  "Artificial Intelligence": { icon: "🤖", bg: "#3b0764, #9333ea" },
  "Security":                { icon: "🔐", bg: "#1e3a5f, #2563eb" },
  "Chemical":                { icon: "🧪", bg: "#042f2e, #0d9488" },

  "AI&ML":                   { icon: "🤖", bg: "#3b0764, #9333ea" },
  "DS":                      { icon: "📊", bg: "#1e3a5f, #2563eb" },
  "MBA":                     { icon: "📈", bg: "#500724, #db2777" },
  "VLSI":                    { icon: "🔬", bg: "#042f2e, #0d9488" },
  "PHARMA":                  { icon: "💊", bg: "#1a2e05, #65a30d" },
  "BCA":                     { icon: "🖱️", bg: "#4c0519, #e11d48" },
};

const DEFAULT = { icon: "🎓", bg: "#1e1b4b, #4338ca" };


function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const raw = localStorage.getItem("user");
  const user = raw ? JSON.parse(raw) : {};
  const initial = (user.fullName || user.email || "U")[0].toUpperCase();

  useEffect(() => {
    if (!raw) {
      navigate("/login");
      return;
    }
    try {
      const u = JSON.parse(raw);
      if (!u.email) { navigate("/login"); return; }
    } catch {
      navigate("/login");
      return;
    }

    axios
      .get("https://ttdeployment-ama5.onrender.com/api/course/all")
      .then((res) => {
        console.log("Courses loaded:", res.data.length);
        setCourses(res.data);
      })
      .catch((err) => {
        console.error("Error:", err);
        alert("Error loading courses. Make sure backend is running on port 8080.");
      })
      .finally(() => setLoading(false));
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#060a14" }}>

      {/* NAVBAR */}
      <nav style={{
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px", height: "68px",
        background: "rgba(6,10,20,0.95)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "linear-gradient(135deg,#6366f1,#818cf8)",
            display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 20,
          }}>🎓</div>
          <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.1rem" }}>
            Anurag University
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "6px 14px 6px 6px", borderRadius: 999,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#94a3b8", fontSize: "0.875rem",
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: "50%",
              background: "linear-gradient(135deg,#6366f1,#818cf8)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontWeight: 700, fontSize: 13,
            }}>{initial}</div>
            {user.fullName || user.email}
          </div>

          <button onClick={() => navigate("/mycourses")} style={{
            padding: "8px 18px",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 8, color: "#f1f5f9",
            fontWeight: 600, fontSize: "0.875rem", cursor: "pointer",
          }}>📚 My Courses</button>

          <button onClick={logout} style={{
            padding: "8px 18px",
            background: "rgba(239,68,68,0.12)",
            border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: 8, color: "#f87171",
            fontWeight: 600, fontSize: "0.875rem", cursor: "pointer",
          }}>⬅ Logout</button>
        </div>
      </nav>

      {/* BODY */}
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "36px 28px" }}>

        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "#f1f5f9", marginBottom: 6 }}>
            Available Courses
          </h1>
          <p style={{ color: "#94a3b8" }}>
            Browse and register for courses at Anurag University
          </p>
        </div>

        {/* STATS */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3,1fr)",
          gap: 16, marginBottom: 36,
        }}>
          {[
            { icon: "📖", label: "Total Courses", val: courses.length, color: "rgba(99,102,241,0.15)" },
            { icon: "✅", label: "Open Seats", val: courses.filter(c => c.availableSeats > 0).length, color: "rgba(16,185,129,0.15)" },
            { icon: "🏆", label: "Departments", val: new Set(courses.map(c => c.department)).size, color: "rgba(245,158,11,0.15)" },
          ].map((s) => (
            <div key={s.label} style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14, padding: "20px 24px",
              display: "flex", alignItems: "center", gap: 16,
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: s.color, display: "flex",
                alignItems: "center", justifyContent: "center", fontSize: 22,
              }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#f1f5f9" }}>{s.val}</div>
                <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* COURSES */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#94a3b8" }}>
            <div style={{
              width: 44, height: 44,
              border: "3px solid rgba(255,255,255,0.1)",
              borderTopColor: "#6366f1", borderRadius: "50%",
              animation: "spin 0.75s linear infinite",
              margin: "0 auto 16px",
            }}></div>
            Loading courses...
          </div>
        ) : courses.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#94a3b8" }}>
            <div style={{ fontSize: "4rem", marginBottom: 16 }}>📭</div>
            <p style={{ fontSize: "1.1rem" }}>No courses found in database</p>
            <p style={{ fontSize: "0.85rem", marginTop: 8, color: "#475569" }}>
              Run the SQL insert query in MySQL Workbench to add courses
            </p>
          </div>
        ) : (
          /* 3 PER ROW GRID */
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}>
            {courses.map((c) => {
              const cfg = DEPT_CONFIG[c.department] || DEFAULT;
              const isFull = c.availableSeats <= 0;
              return (
                <div key={c.id} style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16, overflow: "hidden",
                  cursor: "pointer",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.4)";
                    e.currentTarget.style.borderColor = "rgba(99,102,241,0.4)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  }}
                >
                  {/* BANNER */}
                  <div style={{
                    height: 160,
                    background: `linear-gradient(135deg, ${cfg.bg})`,
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    position: "relative",
                  }}>
                    <div style={{ fontSize: "3.5rem", lineHeight: 1 }}>{cfg.icon}</div>
                    <div style={{
                      marginTop: 10, fontSize: "0.7rem", fontWeight: 800,
                      textTransform: "uppercase", letterSpacing: "0.12em",
                      color: "rgba(255,255,255,0.9)",
                      background: "rgba(0,0,0,0.3)",
                      padding: "3px 12px", borderRadius: 999,
                    }}>{c.department}</div>
                    <div style={{
                      position: "absolute", bottom: 10, right: 10,
                      fontSize: "0.72rem", fontWeight: 700,
                      padding: "4px 12px", borderRadius: 999,
                      background: isFull ? "rgba(239,68,68,0.9)" : "rgba(16,185,129,0.9)",
                      color: "#fff",
                    }}>
                      {isFull ? "🔴 Full" : `🟢 ${c.availableSeats} seats`}
                    </div>
                  </div>

                  {/* CARD BODY */}
                  <div style={{ padding: "18px 20px 20px" }}>
                    <h3 style={{
                      fontSize: "1rem", fontWeight: 700,
                      color: "#f1f5f9", marginBottom: 16, lineHeight: 1.35,
                    }}>{c.name}</h3>
                    <button
                      onClick={() => navigate(`/course-details/${c.id}`)}
                      style={{
                        width: "100%", padding: 10,
                        background: "linear-gradient(135deg,#6366f1,#818cf8)",
                        color: "#fff", border: "none",
                        borderRadius: 8, fontWeight: 700,
                        fontSize: "0.875rem", cursor: "pointer",
                      }}
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Spinner animation */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default Dashboard;
