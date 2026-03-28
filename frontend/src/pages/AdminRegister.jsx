import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function AdminRegister() {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const ch = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  const handleSubmit = async () => {
    setError("");
    if (!formData.username || !formData.email || !formData.password) {
      setError("All fields are required");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("https://ttdeployment-ama5.onrender.com/api/admin/register", {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });
      if (res.data === "Registration Successful!") {
        alert("Admin account created! Please log in.");
        navigate("/admin-login");
      } else {
        setError(res.data || "Registration failed. Please try again.");
      }
    } catch (err) {
      if (err.request && !err.response) {
        setError("Cannot connect to server. Make sure Spring Boot is running on port 8080.");
      } else {
        setError(err.response?.data || "Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%", padding: "13px 14px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 8, color: "#f1f5f9",
    fontSize: "0.9375rem", outline: "none",
    boxSizing: "border-box", fontFamily: "'Inter', sans-serif",
  };

  const labelStyle = {
    display: "block", fontSize: "0.78rem", fontWeight: 600,
    color: "#94a3b8", marginBottom: 7,
    textTransform: "uppercase", letterSpacing: "0.05em",
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", background: "#060a14", padding: 24,
      fontFamily: "'Inter', system-ui, sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      {/* Orb */}
      <div style={{
        position: "fixed", width: 480, height: 480, borderRadius: "50%",
        background: "radial-gradient(circle, #f59e0b, #d97706)",
        bottom: -120, right: -120, filter: "blur(90px)",
        opacity: 0.15, pointerEvents: "none",
      }} />

      {/* Dot grid */}
      <div style={{
        position: "fixed", inset: 0,
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "36px 36px", pointerEvents: "none",
      }} />

      <div style={{
        width: "100%", maxWidth: 440, position: "relative", zIndex: 10,
        background: "rgba(13,21,37,0.95)",
        border: "1px solid rgba(255,255,255,0.09)",
        borderRadius: 24, padding: "48px 44px",
        boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
      }}>
        {/* Back */}
        <button onClick={() => navigate("/admin-login")} style={{
          display: "flex", alignItems: "center", gap: 6,
          background: "none", border: "none", color: "#475569",
          fontSize: "0.82rem", cursor: "pointer", marginBottom: 28,
          fontFamily: "'Inter', sans-serif", padding: 0,
        }}>← Back to Admin Login</button>

        {/* Icon */}
        <div style={{
          width: 64, height: 64, borderRadius: 18,
          background: "linear-gradient(135deg, #f59e0b, #d97706)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 32, margin: "0 auto 22px",
          boxShadow: "0 10px 28px rgba(245,158,11,0.4)",
        }}>🛡️</div>

        <h2 style={{
          textAlign: "center", fontSize: "1.75rem", fontWeight: 800,
          color: "#f1f5f9", marginBottom: 6,
        }}>Create Admin Account</h2>
        <p style={{
          textAlign: "center", color: "#94a3b8",
          fontSize: "0.9rem", marginBottom: 32,
        }}>Register as Anurag University Admin</p>

        {error && (
          <div style={{
            background: "rgba(239,68,68,0.12)",
            border: "1px solid rgba(239,68,68,0.35)",
            color: "#f87171", padding: "10px 14px",
            borderRadius: 8, fontSize: "0.875rem",
            marginBottom: 16, textAlign: "center",
          }}>⚠️ {error}</div>
        )}

        {/* Username */}
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Username</label>
          <input
            placeholder="Choose a username"
            value={formData.username}
            onChange={ch("username")}
            style={inputStyle}
          />
        </div>

        {/* Email */}
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Email Address</label>
          <input
            type="email"
            placeholder="admin@anurag.edu.in"
            value={formData.email}
            onChange={ch("email")}
            style={inputStyle}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: 28 }}>
          <label style={labelStyle}>Password</label>
          <input
            type="password"
            placeholder="Min 6 characters"
            value={formData.password}
            onChange={ch("password")}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            style={inputStyle}
          />
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: "100%", padding: 15,
            background: loading ? "#334155" : "linear-gradient(135deg, #f59e0b, #d97706)",
            color: "#fff", border: "none", borderRadius: 8,
            fontSize: "1rem", fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer",
            boxShadow: "0 4px 18px rgba(245,158,11,0.4)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {loading ? "Creating account..." : "🛡️ Create Admin Account →"}
        </button>

        <p style={{
          textAlign: "center", marginTop: 22,
          color: "#94a3b8", fontSize: "0.875rem",
        }}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/admin-login")}
            style={{ color: "#fbbf24", fontWeight: 600, cursor: "pointer" }}
          >Sign In</span>
        </p>
      </div>
    </div>
  );
}

export default AdminRegister;
