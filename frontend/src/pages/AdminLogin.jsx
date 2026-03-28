import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    if (!email || !password) { setError("Email and password are required"); return; }
    setLoading(true);
    try {

const res = await axios.post("https://ttdeployment-ama5.onrender.com/api/admin/login", { email, password });
      if (res.data && res.data.email) {
        localStorage.setItem("admin", JSON.stringify(res.data));
        navigate("/admin-dashboard");
      } else {
        setError("Invalid admin credentials");
      }
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", background: "#060a14", padding: 24,
      fontFamily: "'Inter', system-ui, sans-serif", position: "relative", overflow: "hidden",
    }}>
      {/* Orb */}
      <div style={{
        position: "fixed", width: 480, height: 480, borderRadius: "50%",
        background: "radial-gradient(circle, #f59e0b, #d97706)",
        bottom: -120, right: -120, filter: "blur(90px)", opacity: 0.15, pointerEvents: "none",
      }} />

      <div style={{
        width: "100%", maxWidth: 440,
        background: "rgba(13,21,37,0.95)",
        border: "1px solid rgba(255,255,255,0.09)",
        borderRadius: 24, padding: "52px 44px",
        boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
        position: "relative", zIndex: 10,
      }}>
        {/* Back to roles */}
        <button onClick={() => navigate("/")} style={{
          display: "flex", alignItems: "center", gap: 6,
          background: "none", border: "none", color: "#475569",
          fontSize: "0.82rem", cursor: "pointer", marginBottom: 28,
          fontFamily: "'Inter', sans-serif", padding: 0,
        }}>← Back to Role Selection</button>

        <div style={{
          width: 64, height: 64, borderRadius: 18,
          background: "linear-gradient(135deg,#f59e0b,#d97706)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 32, margin: "0 auto 22px",
          boxShadow: "0 10px 28px rgba(245,158,11,0.4)",
        }}>🛡️</div>

        <h2 style={{
          textAlign: "center", fontSize: "1.875rem", fontWeight: 800,
          color: "#f1f5f9", marginBottom: 6,
        }}>Admin Login</h2>
        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "0.9rem", marginBottom: 32 }}>
          Anurag University Admin Portal
        </p>

        {error && (
          <div style={{
            background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.35)",
            color: "#f87171", padding: "10px 14px", borderRadius: 8,
            fontSize: "0.875rem", marginBottom: 16, textAlign: "center",
          }}>{error}</div>
        )}

        <div style={{ marginBottom: 16 }}>
          <label style={{
            display: "block", fontSize: "0.78rem", fontWeight: 600,
            color: "#94a3b8", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em",
          }}>Email Address</label>
          <input
            type="email" placeholder="admin@anurag.edu.in" value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            style={{
              width: "100%", padding: "13px 14px",
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8, color: "#f1f5f9", fontSize: "0.9375rem",
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{
            display: "block", fontSize: "0.78rem", fontWeight: 600,
            color: "#94a3b8", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em",
          }}>Password</label>
          <input
            type="password" placeholder="Enter admin password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            style={{
              width: "100%", padding: "13px 14px",
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8, color: "#f1f5f9", fontSize: "0.9375rem",
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        <button onClick={handleLogin} disabled={loading} style={{
          width: "100%", padding: 15,
          background: "linear-gradient(135deg,#f59e0b,#d97706)",
          color: "#fff", border: "none", borderRadius: 8,
          fontSize: "1rem", fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
          boxShadow: "0 4px 18px rgba(245,158,11,0.4)", fontFamily: "'Inter', sans-serif",
        }}>
          {loading ? "Signing in..." : "🛡️ Admin Sign In →"}
        </button>

        {/* Register link */}
        <p style={{ textAlign: "center", marginTop: 22, color: "#94a3b8", fontSize: "0.875rem" }}>
          Don't have an admin account?{" "}
          <span
            onClick={() => navigate("/admin-register")}
            style={{ color: "#fbbf24", fontWeight: 600, cursor: "pointer" }}
          >
            Create Admin Account
          </span>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
