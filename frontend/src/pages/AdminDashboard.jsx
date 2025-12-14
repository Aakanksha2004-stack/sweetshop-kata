import { useEffect, useState } from "react";
import axios from "axios";
import SweetCard from "../components/SweetCard";
import "../App.css";

const API = "http://localhost:4000";

function AdminDashboard({ token, onLogout }) {
  const [sweets, setSweets] = useState([]);
  const [adminEmail, setAdminEmail] = useState("");

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    if (!token) return;

    const payload = JSON.parse(atob(token.split(".")[1]));
    setAdminEmail(payload.email);

    fetchSweets();
  }, [token]);

  const fetchSweets = async () => {
    const res = await axios.get(`${API}/api/sweets`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setSweets(res.data);
  };

  /* ================= ACTIONS ================= */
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

  /* ================= STATS ================= */
  const total = sweets.length;
  const inStock = sweets.filter((s) => s.quantity > 0).length;
  const outOfStock = sweets.filter((s) => s.quantity === 0).length;
  const lowStock = sweets.filter((s) => s.quantity > 0 && s.quantity <= 5).length;

  return (
    <div className="app-bg">
      {/* ================= TOP BAR ================= */}
      <header className="topbar">
        <div className="logo">🍬 Sweet Shop</div>
        <div className="top-actions">
          <span className="role-badge admin">ADMIN</span>
          <button className="btn-outline" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main className="container">
        {/* ================= WELCOME ================= */}
        <div className="card">
          <h2>Admin Dashboard</h2>
          <p className="subtitle">
            Welcome, {adminEmail}. Manage inventory and sweets easily.
          </p>
        </div>

        {/* ================= STATS ================= */}
        <div className="stats-grid">
          <div className="stat-card">
            <p>Total Products</p>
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

          <div className="stat-card warning">
            <p>Low Stock</p>
            <h3>{lowStock}</h3>
          </div>
        </div>

        {/* ================= SWEETS ================= */}
        <section className="card">
          <h2>Manage Sweets</h2>

          <div className="grid">
            {sweets.map((s) => (
              <SweetCard
                key={s.id}
                sweet={s}
                onPurchase={() => purchaseSweet(s.id)}
                onRestock={() => restockSweet(s.id)}
                onDelete={() => deleteSweet(s.id)}
                isAdmin={true}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
