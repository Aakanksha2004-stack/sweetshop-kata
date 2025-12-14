// import { Routes, Route, Navigate } from "react-router-dom";
// //import LoginPage from "./pages/LoginPage";
// import UserDashboard from "./pages/UserDashboard";
// import AdminDashboard from "./pages/AdminDashboard";

// function App() {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     return <LoginPage />;
//   }

//   const payload = JSON.parse(atob(token.split(".")[1]));
//   const role = payload.role || "user";

//   return (
//     <Routes>
//       <Route
//         path="/"
//         element={
//           role === "admin" ? (
//             <AdminDashboard />
//           ) : (
//             <UserDashboard />
//           )
//         }
//       />
//       <Route path="*" element={<Navigate to="/" />} />
//     </Routes>
//   );
// }

// export default App;

import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:4000";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [sweets, setSweets] = useState([]);
  const [mode, setMode] = useState("login");

  /* ================= AUTH ================= */
  const login = async () => {
    setError("");
    try {
      const res = await axios.post(`${API}/api/auth/login`, {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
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

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setSweets([]);
  };

  /* ================= DATA ================= */
  const fetchSweets = async () => {
    const res = await axios.get(`${API}/api/sweets`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setSweets(res.data);
  };

  const purchaseSweet = async (id) => {
    await axios.post(
      `${API}/api/sweets/${id}/purchase`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchSweets();
  };

  const restockSweet = async (id) => {
    const amount = prompt("Enter restock quantity:");
    if (!amount || Number(amount) <= 0) return;

    await axios.post(
      `${API}/api/sweets/${id}/restock`,
      { amount: Number(amount) },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchSweets();
  };

  const deleteSweet = async (id) => {
    if (!window.confirm("Delete this sweet?")) return;
    await axios.delete(`${API}/api/sweets/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchSweets();
  };

  useEffect(() => {
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setRole(payload.role || "user");
      fetchSweets();
    }
  }, [token]);

  /* ================= LOGIN PAGE ================= */
  if (!token) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h1>🍬 Sweet Shop</h1>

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
            placeholder="Email"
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

  /* ================= DASHBOARD ================= */
  return (
    <div className="app-bg">
      <header className="topbar">
        <div className="logo">🍬 Sweet Shop</div>
        <div className="top-actions">
          <span className={`role-badge ${role}`}>
            {role === "admin" ? "ADMIN" : "USER"}
          </span>
          <button className="btn-outline" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main className="container">
        <section className="card">
          <h2>Available Sweets</h2>

          <div className="grid">
            {sweets.map((s) => (
              <div className="sweet-card" key={s.id}>
                <h3>{s.name}</h3>
                <p className="category">{s.category}</p>
                <div className="price">₹{s.price}</div>
                <div className="qty">Qty: {s.quantity}</div>

                <button
                  className="btn-primary"
                  disabled={s.quantity === 0}
                  onClick={() => purchaseSweet(s.id)}
                >
                  Purchase
                </button>

                {role === "admin" && (
                  <div className="admin-actions">
                    <button
                      className="btn-success"
                      onClick={() => restockSweet(s.id)}
                    >
                      Restock
                    </button>
                    <button
                      className="btn-danger"
                      onClick={() => deleteSweet(s.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
