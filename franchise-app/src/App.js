import React, { useEffect, useState } from "react";

export default function App() {
  const [bulk, setBulk] = useState([]);
  const [wholesalers, setWholesalers] = useState([]);

  useEffect(() => {
    // Load bulk grouped orders
    fetch("http://localhost:5000/api/franchise/bulk-orders")
      .then(res => res.json())
      .then(data => {
        setBulk(Array.isArray(data) ? data : []);
      });

    // Load top wholesalers
    fetch("http://localhost:5000/api/franchise/top-wholesalers")
      .then(res => res.json())
      .then(data => {
        console.log("Wholesalers API:", data);
        setWholesalers(Array.isArray(data) ? data : []);
      });
  }, []);

  return (
    <div style={styles.page}>
      <h1>🏢 Franchise Dashboard</h1>

      {/* BULK ORDERS */}
      <h2 style={styles.section}>📦 Grouped Bulk Orders</h2>

      {bulk.length === 0 && <p>No bulk orders yet</p>}

      <div style={styles.grid}>
        {bulk.map((b, i) => (
          <div key={i} style={styles.card}>
            <h3>{b.product || b.productName}</h3>
            <h2>{b.totalQuantity} KG</h2>
          </div>
        ))}
      </div>

      {/* WHOLESALERS */}
      <h2 style={styles.section}>🏭 Top 2 Wholesalers</h2>

      {wholesalers.length === 0 && <p>No wholesalers found</p>}

      {Array.isArray(wholesalers) && wholesalers.map(w => (
        <div key={w._id} style={styles.wholesalerCard}>
          <div>
            <b>{w.name}</b>
            <p style={styles.text}>{w.address || "No address"}</p>
            <p style={styles.phone}>📞 {w.phone}</p>
          </div>

          {/* PRICE TABLE */}
          <div style={styles.priceBox}>
            <h4>Pricing</h4>

            {w.pricing?.length > 0 ? (
              w.pricing.map((p, i) => (
                <div key={i} style={styles.priceRow}>
                  <span>{p.product}</span>
                  <b>₹ {p.pricePerKg} / KG</b>
                </div>
              ))
            ) : (
              <p style={{ fontSize: 13 }}>No price data</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  page: {
    padding: 30,
    background: "#f7f7f7",
    minHeight: "100vh",
    fontFamily: "Segoe UI"
  },

  section: {
    marginTop: 30,
    fontWeight: 700
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 16,
    marginTop: 12
  },

  card: {
    background: "#fff",
    padding: 18,
    borderRadius: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
  },

  wholesalerCard: {
    background: "#fff",
    padding: 18,
    borderRadius: 14,
    marginTop: 15,
    display: "flex",
    justifyContent: "space-between",
    gap: 20,
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
    flexWrap: "wrap"
  },

  priceBox: {
    background: "#f8fafc",
    padding: 12,
    borderRadius: 10,
    minWidth: 200
  },

  priceRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 6
  },

  phone: {
    fontWeight: 600,
    color: "#16a34a"
  },

  text: {
    fontSize: 13,
    color: "#6b7280"
  }
};
