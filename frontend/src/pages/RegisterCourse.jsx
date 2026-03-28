import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "../App.css";

function RegisterCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const raw = localStorage.getItem("user");
  const user = raw ? JSON.parse(raw) : {};

  const [data, setData] = useState({
    studentName: "",
    phone: "",
    fatherName: "",
    fatherPhone: "",
    motherName: "",
    motherPhone: "",
  });
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ch = (field) => (e) => setData({ ...data, [field]: e.target.value });

  const handleSubmit = async () => {
    setError("");
    if (!data.studentName || !data.phone) {
      setError("Student name and phone number are required");
      return;
    }
    if (data.phone.length !== 10) {
      setError("Phone number must be 10 digits");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("https://ttdeployment-ama5.onrender.com/api/course/register", {
        studentName: data.studentName,
        phone: data.phone,
        fatherName: data.fatherName,
        fatherPhone: data.fatherPhone,
        motherName: data.motherName,
        motherPhone: data.motherPhone,
        email: user.email,
        courseId: Number(id),
      });
      console.log("Response:", res.data);
      setShowModal(true);
    } catch (err) {
      console.error("Error:", err);
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#060a14" }}>

      {/* SUCCESS MODAL */}
      {showModal && (
        <div style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(8px)",
          zIndex: 9999,
          display: "flex", alignItems: "center",
          justifyContent: "center", padding: "24px"
        }}>
          <div style={{
            background: "#0d1525",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 24, padding: "52px 48px",
            maxWidth: 420, width: "100%",
            textAlign: "center",
            boxShadow: "0 20px 80px rgba(0,0,0,0.7)",
          }}>
            <div style={{
              width: 80, height: 80, borderRadius: "50%",
              background: "linear-gradient(135deg,#10b981,#34d399)",
              display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: 40,
              margin: "0 auto 24px",
              boxShadow: "0 8px 32px rgba(16,185,129,0.4)",
            }}>✅</div>

            <h3 style={{
              fontSize: "1.5rem", fontWeight: 800,
              color: "#f1f5f9", marginBottom: 10,
            }}>Registered Successfully!</h3>

            <p style={{
              color: "#10b981", fontWeight: 700,
              fontSize: "1rem", marginBottom: 8,
            }}>You have been enrolled in the course!</p>

            <p style={{
              color: "#94a3b8", fontSize: "0.9rem",
              marginBottom: 32, lineHeight: 1.6,
            }}>
              Your registration is confirmed. You can view your enrolled
              courses under{" "}
              <strong style={{ color: "#f1f5f9" }}>My Courses</strong>.
            </p>

            <button
              onClick={() => { setShowModal(false); navigate("/dashboard"); }}
              style={{
                width: "100%", padding: "14px",
                background: "linear-gradient(135deg,#6366f1,#818cf8)",
                color: "#fff", border: "none", borderRadius: 10,
                fontSize: "1rem", fontWeight: 700, cursor: "pointer",
                boxShadow: "0 4px 18px rgba(99,102,241,0.4)",
              }}
            >✅ OK — Back to Dashboard</button>
          </div>
        </div>
      )}

      {/* FORM PAGE */}
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "44px 24px" }}>

        <button
          onClick={() => navigate(-1)}
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#94a3b8", fontSize: "0.85rem",
            fontWeight: 500, padding: "8px 16px",
            borderRadius: 8, cursor: "pointer", marginBottom: 28,
          }}
        >← Go Back</button>

        <div style={{
          background: "rgba(13,21,37,0.8)",
          border: "1px solid rgba(255,255,255,0.09)",
          borderRadius: 20, padding: "44px",
          boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
        }}>

          {/* Header */}
          <div style={{
            marginBottom: 32, paddingBottom: 24,
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: 16,
              background: "rgba(99,102,241,0.2)",
              border: "1px solid rgba(99,102,241,0.3)",
              display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: 24, marginBottom: 16,
            }}>📝</div>
            <h2 style={{ fontSize: "1.625rem", fontWeight: 800, color: "#f1f5f9", marginBottom: 6 }}>
              Course Registration
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "0.875rem" }}>
              Fill in your details to complete enrollment
            </p>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: "rgba(239,68,68,0.12)",
              border: "1px solid rgba(239,68,68,0.35)",
              color: "#f87171", padding: "10px 14px",
              borderRadius: 8, fontSize: "0.875rem",
              marginBottom: 16, textAlign: "center",
            }}>{error}</div>
          )}

          {/* Student Info */}
          <p style={{
            fontSize: "0.72rem", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.1em",
            color: "#475569", margin: "0 0 12px",
            paddingBottom: 7, borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}>👤 Student Information</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#94a3b8", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Student Full Name *
              </label>
              <input
                placeholder="Your full name"
                onChange={ch("studentName")}
                style={{ width: "100%", padding: "12px 14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: "#f1f5f9", fontSize: "0.9375rem", outline: "none", boxSizing: "border-box" }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#94a3b8", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Student Phone *
              </label>
              <input
                placeholder="10-digit mobile" type="tel" maxLength={10}
                onChange={ch("phone")}
                style={{ width: "100%", padding: "12px 14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: "#f1f5f9", fontSize: "0.9375rem", outline: "none", boxSizing: "border-box" }}
              />
            </div>
          </div>

          {/* Father Info */}
          <p style={{
            fontSize: "0.72rem", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.1em",
            color: "#475569", margin: "0 0 12px",
            paddingBottom: 7, borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}>👨 Father's Information</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#94a3b8", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Father's Name
              </label>
              <input
                placeholder="Father's full name"
                onChange={ch("fatherName")}
                style={{ width: "100%", padding: "12px 14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: "#f1f5f9", fontSize: "0.9375rem", outline: "none", boxSizing: "border-box" }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#94a3b8", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Father's Phone
              </label>
              <input
                placeholder="Father's mobile" type="tel" maxLength={10}
                onChange={ch("fatherPhone")}
                style={{ width: "100%", padding: "12px 14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: "#f1f5f9", fontSize: "0.9375rem", outline: "none", boxSizing: "border-box" }}
              />
            </div>
          </div>

          {/* Mother Info */}
          <p style={{
            fontSize: "0.72rem", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.1em",
            color: "#475569", margin: "0 0 12px",
            paddingBottom: 7, borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}>👩 Mother's Information</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 32 }}>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#94a3b8", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Mother's Name
              </label>
              <input
                placeholder="Mother's full name"
                onChange={ch("motherName")}
                style={{ width: "100%", padding: "12px 14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: "#f1f5f9", fontSize: "0.9375rem", outline: "none", boxSizing: "border-box" }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#94a3b8", marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Mother's Phone
              </label>
              <input
                placeholder="Mother's mobile" type="tel" maxLength={10}
                onChange={ch("motherPhone")}
                style={{ width: "100%", padding: "12px 14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: "#f1f5f9", fontSize: "0.9375rem", outline: "none", boxSizing: "border-box" }}
              />
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: "100%", padding: "15px",
              background: loading ? "#334155" : "linear-gradient(135deg,#10b981,#34d399)",
              color: "#fff", border: "none", borderRadius: 10,
              fontSize: "1rem", fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: loading ? "none" : "0 4px 18px rgba(16,185,129,0.4)",
            }}
          >
            {loading ? "Submitting..." : "✅ Submit Registration"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RegisterCourse;
