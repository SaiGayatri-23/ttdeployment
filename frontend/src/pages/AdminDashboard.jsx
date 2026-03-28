import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

const API = "https://ttdeployment-ama5.onrender.com/api/admin";

// ── Modal moved OUTSIDE AdminDashboard so it never re-mounts on keystroke ──
const Modal = ({ title, onSave, onClose, data, setData }) => {
  const inputStyle = {
    width: "100%", padding: "11px 14px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 8, color: "#f1f5f9",
    fontSize: "0.9rem", outline: "none",
    boxSizing: "border-box", marginBottom: 14,
    fontFamily: "'Inter', sans-serif",
  };
  const labelStyle = {
    display: "block", fontSize: "0.75rem",
    fontWeight: 600, color: "#94a3b8",
    marginBottom: 6, textTransform: "uppercase",
    letterSpacing: "0.05em",
  };

  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "rgba(0,0,0,0.75)",
      backdropFilter: "blur(8px)",
      zIndex: 9998, display: "flex",
      alignItems: "center", justifyContent: "center", padding: 24,
    }}>
      <div style={{
        background: "#0d1525",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 20, padding: 40,
        width: "100%", maxWidth: 480,
        boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        fontFamily: "'Inter', sans-serif",
      }}>
        <h3 style={{ color: "#f1f5f9", fontWeight: 800, fontSize: "1.3rem", marginBottom: 24 }}>
          {title}
        </h3>

        <label style={labelStyle}>Course Name *</label>
        <input
          style={inputStyle}
          placeholder="e.g. B.Tech Mechanical Engineering"
          value={data.name || ""}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />

        <label style={labelStyle}>Department *</label>
        <input
          style={inputStyle}
          placeholder="e.g. Mechanical"
          value={data.department || ""}
          onChange={(e) => setData({ ...data, department: e.target.value })}
        />

        <label style={labelStyle}>Available Seats *</label>
        <input
          style={inputStyle}
          type="number"
          placeholder="e.g. 60"
          value={data.availableSeats || ""}
          onChange={(e) => setData({ ...data, availableSeats: e.target.value })}
        />

        <label style={labelStyle}>Description</label>
        <textarea
          style={{ ...inputStyle, height: 80, resize: "vertical" }}
          placeholder="Course description..."
          value={data.description || ""}
          onChange={(e) => setData({ ...data, description: e.target.value })}
        />

        <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
          <button onClick={onSave} style={{
            flex: 1, padding: 12,
            background: "linear-gradient(135deg,#6366f1,#818cf8)",
            color: "#fff", border: "none", borderRadius: 8,
            fontWeight: 700, cursor: "pointer", fontSize: "0.9rem",
            fontFamily: "'Inter', sans-serif",
          }}>✅ Save</button>
          <button onClick={onClose} style={{
            flex: 1, padding: 12,
            background: "rgba(255,255,255,0.06)",
            color: "#94a3b8",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8, fontWeight: 600,
            cursor: "pointer", fontSize: "0.9rem",
            fontFamily: "'Inter', sans-serif",
          }}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

// ── Main Dashboard ──────────────────────────────────────────────────────────
function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [activeTab, setActiveTab] = useState("courses");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [newCourse, setNewCourse] = useState({
    name: "", department: "", availableSeats: "", description: "",
  });
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loadError, setLoadError] = useState("");
  const navigate = useNavigate();

  const raw = localStorage.getItem("admin");
  const admin = raw ? JSON.parse(raw) : {};

  useEffect(() => {
    if (!admin.email) { navigate("/admin-login"); return; }
    loadCourses();
    loadRegistrations();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await axios.get(`${API}/courses`);
      setCourses(res.data);
      setLoadError("");
    } catch (err) {
      setLoadError(
        err.code === "ERR_NETWORK"
          ? "Cannot connect to server. Make sure Spring Boot is running on port 8080."
          : `Failed to load courses: ${err.response?.status || err.message}`
      );
    }
  };

  const loadRegistrations = async () => {
    try {
      const res = await axios.get(`${API}/registrations`);
      setRegistrations(res.data);
    } catch { /* silent */ }
  };

  const showMsg = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  };

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/admin-login");
  };

  const handleAddCourse = async () => {
    if (!newCourse.name || !newCourse.department || !newCourse.availableSeats) {
      showMsg("Name, department and seats are required", "error"); return;
    }
    try {
      await axios.post(`${API}/courses`, {
        ...newCourse, availableSeats: Number(newCourse.availableSeats),
      });
      showMsg("Course added successfully!");
      setShowAddModal(false);
      setNewCourse({ name: "", department: "", availableSeats: "", description: "" });
      loadCourses();
    } catch { showMsg("Failed to add course", "error"); }
  };

  const handleEditCourse = async () => {
    try {
      await axios.put(`${API}/courses/${selectedCourse.id}`, {
        ...selectedCourse, availableSeats: Number(selectedCourse.availableSeats),
      });
      showMsg("Course updated successfully!");
      setShowEditModal(false);
      loadCourses();
    } catch { showMsg("Failed to update course", "error"); }
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    try {
      await axios.delete(`${API}/courses/${id}`);
      showMsg("Course deleted!");
      loadCourses();
    } catch { showMsg("Failed to delete course", "error"); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#060a14", fontFamily: "'Inter', sans-serif" }}>

      {/* TOAST */}
      {message.text && (
        <div style={{
          position: "fixed", top: 20, right: 20,
          background: message.type === "error" ? "rgba(239,68,68,0.15)" : "rgba(16,185,129,0.15)",
          border: `1px solid ${message.type === "error" ? "rgba(239,68,68,0.4)" : "rgba(16,185,129,0.4)"}`,
          color: message.type === "error" ? "#f87171" : "#10b981",
          padding: "12px 24px", borderRadius: 10, fontWeight: 600,
          zIndex: 9999, fontSize: "0.9rem",
          boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
        }}>
          {message.type === "error" ? "❌" : "✅"} {message.text}
        </div>
      )}

      {/* ADD MODAL */}
      {showAddModal && (
        <Modal
          title="➕ Add New Course"
          data={newCourse}
          setData={setNewCourse}
          onSave={handleAddCourse}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {/* EDIT MODAL */}
      {showEditModal && selectedCourse && (
        <Modal
          title="✏️ Edit Course"
          data={selectedCourse}
          setData={setSelectedCourse}
          onSave={handleEditCourse}
          onClose={() => setShowEditModal(false)}
        />
      )}

      {/* NAVBAR */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 32px", height: 68,
        background: "rgba(6,10,20,0.95)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "linear-gradient(135deg,#f59e0b,#d97706)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
          }}>🛡️</div>
          <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.1rem" }}>
            Admin Panel — Anurag University
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            padding: "6px 14px", borderRadius: 999,
            background: "rgba(245,158,11,0.1)",
            border: "1px solid rgba(245,158,11,0.3)",
            color: "#fbbf24", fontSize: "0.85rem", fontWeight: 600,
          }}>🛡️ {admin.username || admin.email}</div>
          <button onClick={logout} style={{
            padding: "8px 18px",
            background: "rgba(239,68,68,0.12)",
            border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: 8, color: "#f87171",
            fontWeight: 600, fontSize: "0.875rem",
            cursor: "pointer", fontFamily: "'Inter', sans-serif",
          }}>⬅ Logout</button>
        </div>
      </nav>

      {/* BODY */}
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "36px 28px" }}>

        {/* ERROR BANNER */}
        {loadError && (
          <div style={{
            background: "rgba(239,68,68,0.12)",
            border: "1px solid rgba(239,68,68,0.35)",
            color: "#f87171", padding: "14px 20px",
            borderRadius: 10, marginBottom: 24,
            fontSize: "0.9rem", display: "flex", alignItems: "center", gap: 10,
          }}>
            <span>⚠️</span>
            <div>
              <strong>Connection Error:</strong> {loadError}
              <button onClick={() => { loadCourses(); loadRegistrations(); }} style={{
                marginLeft: 16, padding: "4px 12px",
                background: "rgba(239,68,68,0.2)",
                border: "1px solid rgba(239,68,68,0.4)",
                borderRadius: 6, color: "#f87171",
                cursor: "pointer", fontSize: "0.8rem",
                fontFamily: "'Inter', sans-serif",
              }}>↻ Retry</button>
            </div>
          </div>
        )}

        {/* STATS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 32 }}>
          {[
            { icon: "📖", label: "Total Courses", val: courses.length, color: "rgba(99,102,241,0.15)" },
            { icon: "👥", label: "Total Registrations", val: registrations.length, color: "rgba(16,185,129,0.15)" },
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

        {/* TABS */}
        <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
          {[
            { key: "courses", label: "📚 Manage Courses" },
            { key: "registrations", label: "👥 View Registrations" },
          ].map((tab) => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
              padding: "10px 24px",
              background: activeTab === tab.key
                ? "linear-gradient(135deg,#6366f1,#818cf8)"
                : "rgba(255,255,255,0.05)",
              color: activeTab === tab.key ? "#fff" : "#94a3b8",
              border: activeTab === tab.key ? "none" : "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8, fontWeight: 700, fontSize: "0.9rem",
              cursor: "pointer", fontFamily: "'Inter', sans-serif",
            }}>{tab.label}</button>
          ))}
        </div>

        {/* COURSES TAB */}
        {activeTab === "courses" && (
          <>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
              <button onClick={() => setShowAddModal(true)} style={{
                padding: "10px 24px",
                background: "linear-gradient(135deg,#10b981,#34d399)",
                color: "#fff", border: "none", borderRadius: 8,
                fontWeight: 700, fontSize: "0.9rem", cursor: "pointer",
                boxShadow: "0 4px 14px rgba(16,185,129,0.35)",
                fontFamily: "'Inter', sans-serif",
              }}>➕ Add New Course</button>
            </div>

            {courses.length === 0 && !loadError ? (
              <div style={{ textAlign: "center", padding: "60px 0", color: "#475569" }}>
                <div style={{ fontSize: "3rem", marginBottom: 12 }}>📚</div>
                <p>No courses yet. Click "Add New Course" to get started.</p>
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "rgba(99,102,241,0.1)" }}>
                      {["#", "Course Name", "Department", "Available Seats", "Actions"].map((h) => (
                        <th key={h} style={{
                          padding: "14px 16px", textAlign: "left",
                          color: "#94a3b8", fontSize: "0.78rem", fontWeight: 700,
                          textTransform: "uppercase", letterSpacing: "0.06em",
                          borderBottom: "1px solid rgba(255,255,255,0.07)",
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((c, i) => (
                      <tr key={c.id}
                        style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                        onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                      >
                        <td style={{ padding: "14px 16px", color: "#475569" }}>{i + 1}</td>
                        <td style={{ padding: "14px 16px", color: "#f1f5f9", fontWeight: 600 }}>{c.name}</td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{
                            padding: "3px 10px", borderRadius: 999,
                            background: "rgba(99,102,241,0.15)",
                            color: "#818cf8", fontSize: "0.75rem", fontWeight: 700,
                          }}>{c.department}</span>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ color: c.availableSeats > 0 ? "#10b981" : "#ef4444", fontWeight: 700 }}>
                            {c.availableSeats > 0 ? `🟢 ${c.availableSeats}` : "🔴 Full"}
                          </span>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <div style={{ display: "flex", gap: 8 }}>
                            <button
                              onClick={() => { setSelectedCourse({ ...c }); setShowEditModal(true); }}
                              style={{
                                padding: "6px 14px",
                                background: "rgba(99,102,241,0.15)", color: "#818cf8",
                                border: "1px solid rgba(99,102,241,0.3)",
                                borderRadius: 6, cursor: "pointer",
                                fontWeight: 600, fontSize: "0.8rem",
                                fontFamily: "'Inter', sans-serif",
                              }}>✏️ Edit</button>
                            <button
                              onClick={() => handleDeleteCourse(c.id)}
                              style={{
                                padding: "6px 14px",
                                background: "rgba(239,68,68,0.12)", color: "#f87171",
                                border: "1px solid rgba(239,68,68,0.3)",
                                borderRadius: 6, cursor: "pointer",
                                fontWeight: 600, fontSize: "0.8rem",
                                fontFamily: "'Inter', sans-serif",
                              }}>🗑️ Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* REGISTRATIONS TAB */}
        {activeTab === "registrations" && (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "rgba(99,102,241,0.1)" }}>
                  {["#", "Student Name", "Email", "Phone", "Course ID", "Father Name", "Mother Name"].map((h) => (
                    <th key={h} style={{
                      padding: "14px 16px", textAlign: "left",
                      color: "#94a3b8", fontSize: "0.78rem", fontWeight: 700,
                      textTransform: "uppercase", letterSpacing: "0.06em",
                      borderBottom: "1px solid rgba(255,255,255,0.07)",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {registrations.map((r, i) => (
                  <tr key={r.id}
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                  >
                    <td style={{ padding: "14px 16px", color: "#475569" }}>{i + 1}</td>
                    <td style={{ padding: "14px 16px", color: "#f1f5f9", fontWeight: 600 }}>{r.studentName}</td>
                    <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{r.email}</td>
                    <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{r.phone}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{
                        padding: "3px 10px", borderRadius: 999,
                        background: "rgba(16,185,129,0.15)",
                        color: "#10b981", fontSize: "0.75rem", fontWeight: 700,
                      }}>Course #{r.courseId}</span>
                    </td>
                    <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{r.fatherName || "—"}</td>
                    <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{r.motherName || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {registrations.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 0", color: "#475569" }}>
                <div style={{ fontSize: "3rem", marginBottom: 12 }}>👥</div>
                <p>No registrations yet</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
