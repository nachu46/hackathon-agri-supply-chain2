import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Header from "../components/Header";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <Header />

      <div style={{ padding: 20 }}>
        <h2>Your Cart 🛒</h2>

        {cart.length === 0 && <p>Cart is empty</p>}

        {cart.map(item => (
          <div key={item._id} style={row}>
            <div>
              <strong>{item.name}</strong><br />
              ₹{item.price} × {item.quantity}
            </div>

            <button onClick={() => removeFromCart(item._id)}>
              ❌ Remove
            </button>
          </div>
        ))}

        <h3>Total: ₹{total}</h3>

        {cart.length > 0 && (
          <button style={checkoutBtn} onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>
        )}

        <Link to="/">← Continue Shopping</Link>
      </div>
    </div>
  );
}

const row = {
  display: "flex",
  justifyContent: "space-between",
  background: "#fff",
  padding: 12,
  borderRadius: 10,
  marginBottom: 10
};

const checkoutBtn = {
  background: "#16a34a",
  color: "#fff",
  padding: 12,
  width: "100%",
  marginTop: 10
};
