import { useEffect, useState } from "react";
import axios from "axios";
import SweetCard from "../components/SweetCard";
import "../App.css";

const API = "http://localhost:4000";

function UserDashboard({ token, onLogout }) {
  const [sweets, setSweets] = useState([]);
  const [userEmail, setUserEmail] = useState("");

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    if (!token) return;

    const payload = JSON.parse(atob(token.split(".")[1]));
    setUserEmail(payload.email);

    fetchSweets();
  }, [token]);

  const fetchSweets = async () => {
    const res = await axios.get(`${API}/api/sweets`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setSweets(res.data);
  };

  /* ================= PURCHASE ================= */
  const purchaseSweet = async (id) => {
    await axios.post(
      `${API}/api/sweets/${id}/purchase`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchSweets();
  };

  /* ================= STATS ================= */
  const total = sweets.length;
  const inStock = sweets.filter((s) => s.quantity > 0).length;
  const outOfStock = sweets.filter((s) => s.quantity === 0).length;

  return (
    <div className="app-bg">
      {/* ================= TOP BAR ================= */}
      <header className="topbar">
        <div className="logo">🍬 Sweet Shop</div>
        <div className="top-actions">
          <span className="role-badge user">USER</span>
          <button className="btn-outline" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main className="container">
        {/* ================= WELCOME ================= */}
        <div className="card">
          <h2>Welcome back, {userEmail} 👋</h2>
          <p className="subtitle">
            Browse our delicious collection and find your favorite treats.
          </p>
        </div>

        {/* ================= STATS ================= */}
        <div className="stats-grid">
          <div className="stat-card">
            <p>Total Sweets</p>
            <h3>{total}</h3>
          </div>

          <div className="stat-card success">
            <p>In Stock</p>
            <h3>{inStock}</h3>
          </div>

          <div className="stat-card danger">
            <p>Out of Stock</p>
            <h3>{outOfStock}</h3>
          </div>
        </div>

        {/* ================= SWEETS ================= */}
        <section className="card">
          <h2>Available Sweets</h2>

          <div className="grid">
            {sweets.map((s) => (
              <SweetCard
                key={s.id}
                sweet={s}
                onPurchase={() => purchaseSweet(s.id)}
                isAdmin={false}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default UserDashboard;
