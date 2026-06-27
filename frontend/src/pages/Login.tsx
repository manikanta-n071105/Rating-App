import { useState } from "react";
import api from "../services/api";
import "../styles/auth.css";

// ✅ IMPORT IMAGES
import sanskrithiLogo from "../assets/sanskrithi.png";
import nexusLogo from "../assets/innovative-nexus.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "admin") {
        window.location.href = "/admin";
      } else {
        window.location.href = "/vote";
      }
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* 🔷 LOGOS SECTION */}
        <div className="auth-logos">
          <img src={sanskrithiLogo} alt="Sanskrithi School of Engineering" />
          <img src={nexusLogo} alt="Innovative Nexus CSE Club" />
        </div>

        <div className="auth-title">CSE Club Login</div>

        <input
          className="auth-input"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className="auth-button" onClick={login}>
          Login
        </button>

        <div className="auth-footer">
          No account?{" "}
          <span
            className="auth-link"
            onClick={() => (window.location.href = "/register")}
          >
            Register
          </span>
        </div>
      </div>
    </div>
  );
}
