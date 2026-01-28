import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Header() {
  const { cart } = useContext(CartContext);

  return (
    <div style={bar}>
      <h2 style={{ color: "#fff" }}>🌿 BizKart</h2>

      <input placeholder="Search products..." style={search} />

      <Link to="/cart" style={cartBtn}>
        🛒 Cart ({cart.length})
      </Link>
    </div>
  );
}

const bar = {
  background: "#0f766e",
  padding: "12px 20px",
  display: "flex",
  alignItems: "center",
  gap: 20
};

const search = {
  flex: 1,
  padding: 10,
  borderRadius: 8,
  border: "none"
};

const cartBtn = {
  background: "#22c55e",
  color: "#fff",
  padding: "8px 14px",
  borderRadius: 8,
  textDecoration: "none"
};
