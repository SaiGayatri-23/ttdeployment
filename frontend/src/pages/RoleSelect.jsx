import { useNavigate } from "react-router-dom";
import { useState } from "react";
import campusBg from "../assets/campus.jpg"; // ← put your image at src/assets/campus.jpg

function RoleSelect() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Inter', system-ui, sans-serif",
      backgroundImage: `url(${campusBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}>

      {/* Dark overlay so text stays readable over the photo */}
      <div style={{
        position: "fixed", inset: 0,
        background: "linear-gradient(135deg, rgba(4,7,18,0.88) 0%, rgba(6,10,20,0.82) 50%, rgba(10,5,25,0.90) 100%)",
        zIndex: 0,
      }} />

      {/* Purple orb */}
      <div style={{
        position: "fixed", width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, #6366f1, #4f46e5)",
        top: -160, left: -140, filter: "blur(100px)", opacity: 0.18,
        pointerEvents: "none", zIndex: 1,
      }} />

      {/* Amber orb */}
      <div style={{
        position: "fixed", width: 440, height: 440, borderRadius: "50%",
        background: "radial-gradient(circle, #f59e0b, #d97706)",
        bottom: -120, right: -120, filter: "blur(100px)", opacity: 0.14,
        pointerEvents: "none", zIndex: 1,
      }} />

      {/* Dot grid */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 1,
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "36px 36px", pointerEvents: "none",
      }} />

      {/* ── HEADER ── */}
      <div style={{ textAlign: "center", marginBottom: 56, position: "relative", zIndex: 10 }}>
        <div style={{
          width: 80, height: 80, borderRadius: 22,
          background: "linear-gradient(135deg, #4338ca, #6366f1, #818cf8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "2.5rem", margin: "0 auto 22px",
          boxShadow: "0 8px 40px rgba(99,102,241,0.6), 0 0 0 1px rgba(255,255,255,0.1)",
        }}>🎓</div>

        <h1 style={{
          fontSize: "2.8rem", fontWeight: 900, color: "#fff",
          letterSpacing: "-0.035em", marginBottom: 8, lineHeight: 1.1,
          textShadow: "0 2px 20px rgba(0,0,0,0.6)",
        }}>Anurag University</h1>

        <p style={{
          fontSize: "1rem", color: "rgba(255,255,255,0.5)",
          fontWeight: 400,
        }}>
          Course Registration Portal — Select your role to continue
        </p>

        <div style={{
          width: 60, height: 2, margin: "18px auto 0",
          background: "linear-gradient(90deg, transparent, #6366f1, transparent)",
          borderRadius: 999,
        }} />
      </div>

      {/* ── ROLE CARDS ── */}
      <div style={{
        display: "flex", gap: 28,
        position: "relative", zIndex: 10,
        flexWrap: "wrap", justifyContent: "center",
      }}>

        {/* STUDENT */}
        <div
          onClick={() => navigate("/login")}
          onMouseEnter={() => setHovered("student")}
          onMouseLeave={() => setHovered(null)}
          style={{
            width: 290,
            background: hovered === "student" ? "rgba(99,102,241,0.18)" : "rgba(10,15,35,0.65)",
            backdropFilter: "blur(28px) saturate(160%)",
            WebkitBackdropFilter: "blur(28px) saturate(160%)",
            border: `2px solid ${hovered === "student" ? "#6366f1" : "rgba(255,255,255,0.1)"}`,
            borderRadius: 24, padding: "40px 32px 36px",
            cursor: "pointer",
            transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
            transform: hovered === "student" ? "translateY(-12px) scale(1.02)" : "translateY(0) scale(1)",
            boxShadow: hovered === "student"
              ? "0 32px 80px rgba(0,0,0,0.7), 0 0 60px rgba(99,102,241,0.4)"
              : "0 8px 40px rgba(0,0,0,0.5)",
            textAlign: "center",
          }}
        >
          <div style={{
            width: 82, height: 82, borderRadius: 20,
            background: "linear-gradient(135deg, #1e1b4b, #4338ca, #6366f1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "2.5rem", margin: "0 auto 20px",
            boxShadow: "0 8px 28px rgba(99,102,241,0.5)",
            transition: "transform 0.3s ease",
            transform: hovered === "student" ? "scale(1.12) rotate(-3deg)" : "scale(1)",
          }}>🎓</div>

          <h2 style={{
            fontSize: "1.55rem", fontWeight: 800, color: "#f1f5f9",
            marginBottom: 8, letterSpacing: "-0.02em",
          }}>Student</h2>

          <p style={{
            fontSize: "0.875rem", color: "rgba(255,255,255,0.45)",
            lineHeight: 1.65, marginBottom: 28,
          }}>
            Browse & register for courses at Anurag University
          </p>

          <div style={{
            padding: "13px 24px",
            background: "linear-gradient(135deg, #4f46e5, #6366f1, #818cf8)",
            borderRadius: 12, color: "#fff",
            fontWeight: 700, fontSize: "0.925rem",
            boxShadow: "0 4px 20px rgba(99,102,241,0.45)",
          }}>Enter as Student →</div>
        </div>

        {/* ADMIN */}
        <div
          onClick={() => navigate("/admin-login")}
          onMouseEnter={() => setHovered("admin")}
          onMouseLeave={() => setHovered(null)}
          style={{
            width: 290,
            background: hovered === "admin" ? "rgba(245,158,11,0.14)" : "rgba(10,15,35,0.65)",
            backdropFilter: "blur(28px) saturate(160%)",
            WebkitBackdropFilter: "blur(28px) saturate(160%)",
            border: `2px solid ${hovered === "admin" ? "#f59e0b" : "rgba(255,255,255,0.1)"}`,
            borderRadius: 24, padding: "40px 32px 36px",
            cursor: "pointer",
            transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
            transform: hovered === "admin" ? "translateY(-12px) scale(1.02)" : "translateY(0) scale(1)",
            boxShadow: hovered === "admin"
              ? "0 32px 80px rgba(0,0,0,0.7), 0 0 60px rgba(245,158,11,0.3)"
              : "0 8px 40px rgba(0,0,0,0.5)",
            textAlign: "center",
          }}
        >
          <div style={{
            width: 82, height: 82, borderRadius: 20,
            background: "linear-gradient(135deg, #451a03, #92400e, #d97706)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "2.5rem", margin: "0 auto 20px",
            boxShadow: "0 8px 28px rgba(245,158,11,0.45)",
            transition: "transform 0.3s ease",
            transform: hovered === "admin" ? "scale(1.12) rotate(3deg)" : "scale(1)",
          }}>🛡️</div>

          <h2 style={{
            fontSize: "1.55rem", fontWeight: 800, color: "#f1f5f9",
            marginBottom: 8, letterSpacing: "-0.02em",
          }}>Admin</h2>

          <p style={{
            fontSize: "0.875rem", color: "rgba(255,255,255,0.45)",
            lineHeight: 1.65, marginBottom: 28,
          }}>
            Manage courses, students & registrations
          </p>

          <div style={{
            padding: "13px 24px",
            background: "linear-gradient(135deg, #d97706, #f59e0b)",
            borderRadius: 12, color: "#fff",
            fontWeight: 700, fontSize: "0.925rem",
            boxShadow: "0 4px 20px rgba(245,158,11,0.4)",
          }}>Enter as Admin →</div>
        </div>
      </div>

      {/* Footer */}
      <p style={{
        position: "relative", zIndex: 10, marginTop: 52,
        fontSize: "0.78rem", color: "rgba(255,255,255,0.2)", textAlign: "center",
      }}>
        © 2025 Anurag University · Venkatapur, Ghatkesar, Hyderabad
      </p>
    </div>
  );
}

export default RoleSelect;
