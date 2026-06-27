import { useState } from "react";
import api from "../services/api";
import "../styles/auth.css";

// ✅ IMPORT LOGOS
import sanskrithiLogo from "../assets/sanskrithi.png";
import nexusLogo from "../assets/innovative-nexus.png";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await api.post("/auth/register", { name, email, password });
      alert("Registration successful");
      window.location.href = "/login";
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* 🔷 LOGOS */}
        <div className="auth-logos">
          <img src={sanskrithiLogo} alt="Sanskrithi School of Engineering" />
          <img src={nexusLogo} alt="Innovative Nexus CSE Club" />
        </div>

        <div className="auth-title">CSE Club Registration</div>

        <input
          className="auth-input"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          className="auth-input"
          placeholder="Email (@sseptp.org)"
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

        <button className="auth-button" onClick={register}>
          Register
        </button>

        <div className="auth-footer">
          Already have an account?{" "}
          <span
            className="auth-link"
            onClick={() => (window.location.href = "/login")}
          >
            Login
          </span>
        </div>
      </div>
    </div>
  );
}
