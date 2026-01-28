import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = async () => {
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all details");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        customerName: form.name,
        phone: form.phone,
        address: form.address,
        products: cart.map(item => ({
          productId: item._id,
          quantity: item.quantity
        })),
        totalAmount: total,
        status: "PENDING",
        sentToAdmin: true,
        createdAt: new Date()
      };

      await API.post("/order", orderData);

      clearCart();
      navigate("/success");

    } catch (error) {
      console.error("Order failed:", error);
      alert("Failed to place order. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "auto" }}>
      <h1>🧾 Checkout</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
        <input
          placeholder="Full Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          style={inputStyle}
        />

        <input
          placeholder="Phone Number"
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
          style={inputStyle}
        />

        <textarea
          placeholder="Delivery Address"
          value={form.address}
          onChange={e => setForm({ ...form, address: e.target.value })}
          style={{ ...inputStyle, minHeight: 80 }}
        />
      </div>

      <div style={{ marginTop: 20 }}>
        <h3>🛒 Cart Summary</h3>

        {cart.map(item => (
          <div key={item._id} style={cartRow}>
            <span>{item.name} × {item.quantity}</span>
            <strong>₹{item.price * item.quantity}</strong>
          </div>
        ))}

        <hr style={{ margin: "12px 0" }} />

        <h2>Total: ₹{total}</h2>
      </div>

      <button
        onClick={placeOrder}
        disabled={loading}
        style={{
          marginTop: 20,
          padding: "12px 20px",
          width: "100%",
          background: "#16a34a",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          fontSize: 16,
          fontWeight: 600,
          cursor: "pointer"
        }}
      >
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
}

const inputStyle = {
  padding: "10px 14px",
  borderRadius: 8,
  border: "1px solid #ccc",
  fontSize: 14
};

const cartRow = {
  display: "flex",
  justifyContent: "space-between",
  padding: "6px 0",
  fontSize: 14
};
