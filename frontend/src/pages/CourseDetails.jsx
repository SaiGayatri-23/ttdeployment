import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`https://ttdeployment-ama5.onrender.com/api/course/${id}`)
      .then((res) => {
        setCourse(res.data);
      })
      .catch((err) => {
        console.error("Error loading course:", err);
        setError("Course not found or server error.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh", background: "#060a14",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#94a3b8", flexDirection: "column", gap: 16,
      }}>
        <div style={{
          width: 44, height: 44,
          border: "3px solid rgba(255,255,255,0.1)",
          borderTopColor: "#6366f1", borderRadius: "50%",
          animation: "spin 0.75s linear infinite",
        }}></div>
        Loading course details...
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div style={{
        minHeight: "100vh", background: "#060a14",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", gap: 16, color: "#94a3b8",
      }}>
        <div style={{ fontSize: "4rem" }}>❌</div>
        <p style={{ fontSize: "1.1rem", color: "#f87171" }}>{error || "Course not found"}</p>
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            padding: "10px 24px",
            background: "linear-gradient(135deg,#6366f1,#818cf8)",
            color: "#fff", border: "none", borderRadius: 8,
            fontWeight: 700, cursor: "pointer",
          }}
        >← Back to Dashboard</button>
      </div>
    );
  }

  const isFull = course.availableSeats <= 0;

  return (
    <div style={{ minHeight: "100vh", background: "#060a14", padding: "40px 24px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>

        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#94a3b8", fontSize: "0.85rem",
            fontWeight: 500, padding: "8px 16px",
            borderRadius: 8, cursor: "pointer", marginBottom: 28,
          }}
        >← Back to Dashboard</button>

        {/* Course Card */}
        <div style={{
          background: "rgba(13,21,37,0.9)",
          border: "1px solid rgba(255,255,255,0.09)",
          borderRadius: 20, padding: "40px",
          boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
        }}>

          {/* Header */}
          <div style={{
            marginBottom: 28, paddingBottom: 24,
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}>
            <div style={{
              display: "inline-block",
              padding: "4px 12px", borderRadius: 999,
              fontSize: "0.72rem", fontWeight: 700,
              textTransform: "uppercase", letterSpacing: "0.08em",
              background: "rgba(99,102,241,0.14)",
              color: "#818cf8",
              border: "1px solid rgba(99,102,241,0.28)",
              marginBottom: 12,
            }}>{course.department}</div>
            <h2 style={{
              fontSize: "1.875rem", fontWeight: 800,
              color: "#f1f5f9", lineHeight: 1.2,
            }}>{course.name}</h2>
          </div>

          {/* Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>

            {/* Department */}
            <div style={{
              display: "flex", gap: 16, padding: "16px 0",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}>
              <span style={{
                minWidth: 150, fontSize: "0.78rem", fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.06em",
                color: "#475569", paddingTop: 2,
              }}>📌 Department</span>
              <span style={{ fontSize: "0.9375rem", color: "#f1f5f9", fontWeight: 500 }}>
                {course.department}
              </span>
            </div>

            {/* Description */}
            <div style={{
              display: "flex", gap: 16, padding: "16px 0",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}>
              <span style={{
                minWidth: 150, fontSize: "0.78rem", fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.06em",
                color: "#475569", paddingTop: 2,
              }}>📝 Description</span>
              <span style={{ fontSize: "0.9375rem", color: "#f1f5f9", fontWeight: 500, lineHeight: 1.6 }}>
                {course.description || "No description available."}
              </span>
            </div>

            {/* Available Seats */}
            <div style={{
              display: "flex", gap: 16, padding: "16px 0",
            }}>
              <span style={{
                minWidth: 150, fontSize: "0.78rem", fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.06em",
                color: "#475569", paddingTop: 2,
              }}>🪑 Available Seats</span>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "4px 14px", borderRadius: 999,
                fontSize: "0.875rem", fontWeight: 700,
                background: isFull ? "rgba(239,68,68,0.12)" : "rgba(16,185,129,0.12)",
                color: isFull ? "#f87171" : "#10b981",
                border: isFull ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(16,185,129,0.3)",
              }}>
                {isFull ? "🔴 No Seats Available" : `🟢 ${course.availableSeats} Seats Open`}
              </span>
            </div>
          </div>

          {/* Register Button */}
          <button
            disabled={isFull}
            onClick={() => navigate(`/register-course/${course.id}`)}
            style={{
              width: "100%", marginTop: 32, padding: 15,
              background: isFull
                ? "rgba(255,255,255,0.05)"
                : "linear-gradient(135deg,#6366f1,#818cf8)",
              color: isFull ? "#475569" : "#fff",
              border: isFull ? "1px solid rgba(255,255,255,0.1)" : "none",
              borderRadius: 10, fontSize: "1rem",
              fontWeight: 700, cursor: isFull ? "not-allowed" : "pointer",
              boxShadow: isFull ? "none" : "0 4px 20px rgba(99,102,241,0.45)",
            }}
          >
            {isFull ? "🔴 Class Full — Registration Closed" : "📝 Register for this Course →"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
