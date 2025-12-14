import { useState } from "react";
import axios from "axios";
import "../App.css";

const API = "http://localhost:4000";

function LoginPage({ onLogin }) {
  const [mode, setMode] = useState("login"); // login | register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    setError("");
    try {
      const res = await axios.post(`${API}/api/auth/login`, {
        email,
        password,
      });

      const token = res.data.token;
      localStorage.setItem("token", token);
      onLogin(token); // 🔥 send token to App.jsx
    } catch {
      setError("Invalid email or password");
    }
  };

  const register = async () => {
    setError("");
    try {
      await axios.post(`${API}/api/auth/register`, { email, password });
      setMode("login");
      alert("Account created. Please login.");
    } catch {
      setError("User already exists");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🍬 Sweet Shop</h1>
        <p className="subtitle">
          {mode === "login"
            ? "Welcome back! Login to continue"
            : "Create your Sweet Shop account"}
        </p>

        {error && <div className="error-message">{error}</div>}

        <div className="auth-toggle">
          <button
            className={mode === "login" ? "active" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            className={mode === "register" ? "active" : ""}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        <input
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn-primary"
          onClick={mode === "login" ? login : register}
        >
          {mode === "login" ? "Login" : "Create Account"}
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
