import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    phone: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const ch = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  const handleSubmit = async () => {
    setError("");
    if (!formData.fullName || !formData.email || !formData.username || !formData.password || !formData.phone) {
      setError("All fields are required");
      return;
    }
    if (formData.phone.length !== 10) {
      setError("Phone number must be 10 digits");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
  
const res = await axios.post("https://ttdeployment-ama5.onrender.com/api/student/register", formData);
      if (res.data === "Registration Successful!") {
        alert("Account created! Please log in.");
        navigate("/login");
      } else {
        setError(res.data);
      }
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <div className="auth-logo">🚀</div>
        <h2>Create Account</h2>
        <p className="subtitle">Join Anurag University Portal</p>

        {error && <div className="error-box">{error}</div>}

        <div className="input-group">
          <label>Full Name</label>
          <input placeholder="John Doe" onChange={ch("fullName")} />
          <span className="input-icon">👤</span>
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <input type="email" placeholder="you@example.com" onChange={ch("email")} />
          <span className="input-icon">✉️</span>
        </div>

        <div className="input-group">
          <label>Username</label>
          <input placeholder="Choose a username" onChange={ch("username")} />
          <span className="input-icon">🏷️</span>
        </div>

        <div className="input-group">
          <label>Phone Number</label>
          <input type="tel" placeholder="10-digit phone" maxLength={10} onChange={ch("phone")} />
          <span className="input-icon">📱</span>
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder="Min 6 characters" onChange={ch("password")} />
          <span className="input-icon">🔒</span>
        </div>

        <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? "Creating account..." : "Create Account →"}
        </button>

        <p className="auth-link">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Sign In</span>
        </p>
      </div>
    </div>
  );
}

export default Register;
