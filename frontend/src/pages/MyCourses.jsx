import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function MyCourses() {
  const [enrollments, setEnrollments] = useState([]);
  const [courseMap, setCourseMap] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (!user.email) {
      navigate("/login");
      return;
    }

    Promise.all([
      axios.get(`https://ttdeployment-ama5.onrender.com/api/course/mycourses/${user.email}`),
      axios.get(`https://ttdeployment-ama5.onrender.com/api/course/all`),
    ])
      .then(([regRes, courseRes]) => {
        const map = {};
        courseRes.data.forEach((c) => {
          map[c.id] = c;
        });
        setEnrollments(regRes.data);
        setCourseMap(map);
      })
      .catch((err) => {
        console.error("Error:", err);
        alert("Error loading your courses");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <button className="details-back-btn" onClick={() => navigate("/dashboard")}>
        ← Back to Dashboard
      </button>

      <div className="section-title">
        <div className="icon">📚</div>
        My Enrolled Courses
      </div>

      {loading ? (
        <div className="spinner-wrapper">
          <div className="spinner"></div>
          <span>Loading your courses...</span>
        </div>
      ) : enrollments.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎓</div>
          <p>You haven't enrolled in any courses yet.</p>
          <button
            className="btn-primary"
            style={{ marginTop: "20px", maxWidth: "220px" }}
            onClick={() => navigate("/dashboard")}
          >
            Browse Courses →
          </button>
        </div>
      ) : (
        enrollments.map((d) => {
          const course = courseMap[d.courseId];
          return (
            <div key={d.id} className="reg-card">
              <div className="reg-icon">📖</div>
              <div style={{ flex: 1 }}>
                <h4>{course ? course.name : `Course #${d.courseId}`}</h4>
                <p style={{ fontSize: "0.81rem", color: "var(--text-secondary)", marginTop: "3px" }}>
                  {course && (
                    <span className="dept-tag">{course.department}</span>
                  )}{" "}
                  Enrolled as: {user.email}
                </p>
              </div>
              <div className="reg-status">✅ Active</div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default MyCourses;
