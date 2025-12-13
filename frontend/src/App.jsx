import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:4000";

function App() {
  /* ================= AUTH ================= */
  const [mode, setMode] = useState("login"); // login | register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");

  /* ================= DATA ================= */
  const [sweets, setSweets] = useState([]);

  /* ================= SEARCH ================= */
  const [searchName, setSearchName] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  /* ================= ADMIN ================= */
  const [newSweet, setNewSweet] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
  });

  /* ================= AUTH FUNCTIONS ================= */
  const login = async () => {
    try {
      const res = await axios.post(`${API}/api/auth/login`, { email, password });
      const jwt = res.data.token;
      const payload = JSON.parse(atob(jwt.split(".")[1]));

      localStorage.setItem("token", jwt);
      setToken(jwt);
      setRole(payload.role || "user");
      setError("");
      fetchSweets(jwt);
    } catch {
      setError("Invalid email or password");
    }
  };

  const register = async () => {
    try {
      await axios.post(`${API}/api/auth/register`, { email, password });
      setMode("login");
      setError("");
      alert("Account created. Please login.");
    } catch {
      setError("User already exists");
    }
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setRole("user");
    setSweets([]);
  };

  /* ================= API ================= */
  const fetchSweets = async (jwt = token) => {
    const res = await axios.get(`${API}/api/sweets`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    setSweets(res.data);
  };

  const searchSweets = async () => {
    const params = {};
    if (searchName) params.name = searchName;
    if (searchCategory) params.category = searchCategory;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;

    const res = await axios.get(`${API}/api/sweets/search`, {
      params,
      headers: { Authorization: `Bearer ${token}` },
    });

    let results = res.data;
    if (inStockOnly) results = results.filter((s) => s.quantity > 0);
    setSweets(results);
  };

  const purchaseSweet = async (id) => {
    await axios.post(
      `${API}/api/sweets/${id}/purchase`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchSweets();
  };

  const addSweet = async () => {
    await axios.post(
      `${API}/api/sweets`,
      {
        ...newSweet,
        price: Number(newSweet.price),
        quantity: Number(newSweet.quantity),
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setNewSweet({ name: "", category: "", price: "", quantity: "" });
    fetchSweets();
  };

  const deleteSweet = async (id) => {
    if (!window.confirm("Delete this sweet?")) return;

    await axios.delete(`${API}/api/sweets/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchSweets();
  };

  /* ================= AUTO LOGIN ================= */
  useEffect(() => {
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setRole(payload.role || "user");
      fetchSweets(token);
    }
  }, []);

  /* ================= AUTH PAGE ================= */
  if (!token) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h1>🍬 Sweet Shop</h1>
          <p className="subtitle">
            {mode === "login"
              ? "Welcome back! Login to continue"
              : "Create your sweet account"}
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
        {/* SEARCH */}
        <section className="card">
          <h2>Search & Filter</h2>
          <div className="search-bar">
            <input placeholder="Name" onChange={(e) => setSearchName(e.target.value)} />
            <input placeholder="Category" onChange={(e) => setSearchCategory(e.target.value)} />
            <input type="number" placeholder="Min ₹" onChange={(e) => setMinPrice(e.target.value)} />
            <input type="number" placeholder="Max ₹" onChange={(e) => setMaxPrice(e.target.value)} />
            <label>
              <input type="checkbox" onChange={() => setInStockOnly(!inStockOnly)} /> In stock
            </label>
            <button className="btn-primary" onClick={searchSweets}>Search</button>
            <button className="btn-outline" onClick={() => fetchSweets()}>Reset</button>
          </div>
        </section>

        {/* SWEETS */}
        <section className="card">
          <h2>Available Sweets</h2>
          <div className="grid">
            {sweets.map((s) => (
              <div className="sweet-card" key={s.id}>
                <h3>{s.name}</h3>
                <p className="category">{s.category}</p>
                <div className="price">₹{s.price}</div>
                <div className={`qty ${s.quantity === 0 ? "out" : ""}`}>
                  Qty: {s.quantity}
                </div>

                <div className="card-actions">
                  <button
                    className="btn-primary"
                    disabled={s.quantity === 0}
                    onClick={() => purchaseSweet(s.id)}
                  >
                    Purchase
                  </button>

                  {role === "admin" && (
                    <button
                      className="btn-danger"
                      onClick={() => deleteSweet(s.id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ADMIN */}
        {role === "admin" && (
          <section className="card admin-panel">
            <h2>Admin Panel</h2>
            <div className="admin-form">
              <input placeholder="Name" onChange={(e) => setNewSweet({ ...newSweet, name: e.target.value })} />
              <input placeholder="Category" onChange={(e) => setNewSweet({ ...newSweet, category: e.target.value })} />
              <input type="number" placeholder="Price" onChange={(e) => setNewSweet({ ...newSweet, price: e.target.value })} />
              <input type="number" placeholder="Quantity" onChange={(e) => setNewSweet({ ...newSweet, quantity: e.target.value })} />
              <button className="btn-success" onClick={addSweet}>Add Sweet</button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
