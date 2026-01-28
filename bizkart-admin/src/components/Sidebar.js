import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={sidebar}>
      <h2 style={{ color: "#22c55e" }}>BizKart</h2>

      <nav style={nav}>
        <Link style={link} to="/">📊 Dashboard</Link>
        <Link style={link} to="/farmers">👨‍🌾 Farmers</Link>
        <Link style={link} to="/products">📦 Products</Link>
        <Link style={link} to="/orders">🛒 Orders</Link>
      </nav>
    </div>
  );
}

const sidebar = {
  width: 240,
  height: "100vh",
  background: "#0f172a",
  color: "#fff",
  padding: 20,
  position: "fixed"
};

const nav = {
  display: "flex",
  flexDirection: "column",
  marginTop: 25,
  gap: 15
};

const link = {
  color: "#cbd5e1",
  textDecoration: "none",
  fontSize: 16,
  padding: "10px 14px",
  borderRadius: 8,
  transition: "0.2s"
};
