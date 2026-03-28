import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    if (!email || !password) { setError("Email and password are required"); return; }
    setLoading(true);
    try {
     

const res = await axios.post("https://ttdeployment-ama5.onrender.com/api/student/login", { email, password });
      if (res.data && res.data.email) {
        localStorage.setItem("user", JSON.stringify(res.data));
        navigate("/dashboard");
      } else {
        setError("Invalid email or password");
      }
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-grid"></div>
      <div className="auth-card">

        {/* Back to role selection */}
        <button
          onClick={() => navigate("/")}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "none", border: "none", color: "#475569",
            fontSize: "0.82rem", cursor: "pointer", marginBottom: 20,
            fontFamily: "'Inter', sans-serif", padding: 0,
          }}
        >← Back to Role Selection</button>

        <div className="auth-logo">🎓</div>
        <h2>Welcome Back</h2>
        <p className="subtitle">Sign in to Anurag University Portal</p>

        {error && <div className="error-box">{error}</div>}

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email" placeholder="you@example.com" value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />
          <span className="input-icon">✉️</span>
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password" placeholder="Enter your password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />
          <span className="input-icon">🔒</span>
        </div>

        <button className="btn-primary" onClick={handleLogin} disabled={loading}>
          {loading ? "Signing in..." : "Sign In →"}
        </button>

        <p className="auth-link">
          Don't have an account?{" "}
          <span onClick={() => navigate("/register")}>Create Account</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
