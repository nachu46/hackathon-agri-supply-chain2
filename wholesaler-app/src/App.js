import React, { useEffect, useState } from "react";

function App() {
  const [bulk, setBulk] = useState([]);
  const [ricePrice, setRicePrice] = useState(0);
  const [farmers, setFarmers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/wholesaler/bulk-summary")
      .then(res => res.json())
      .then(data => setBulk(data));

    fetch("http://localhost:5000/api/wholesaler/product-price/Rice")
      .then(res => res.json())
      .then(data => setRicePrice(data.price));

    fetch("http://localhost:5000/api/wholesaler/top-farmers")
      .then(res => res.json())
      .then(data => setFarmers(data));
  }, []);

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>🏭 Wholesaler Dashboard</h1>

      {/* BULK ORDER GRID */}
      <h2 style={styles.sectionTitle}>📦 Bulk Orders from Franchise</h2>
      <div style={styles.grid}>
        {bulk.length === 0 && <p>No bulk orders yet</p>}
        {bulk.map((item, index) => (
          <div key={index} style={styles.card}>
            <h3 style={styles.productName}>{item.productName}</h3>
            <p>Total Quantity</p>
            <h2 style={styles.qty}>{item.totalQuantity} KG</h2>
          </div>
        ))}
      </div>

      {/* PRICE SECTION */}
      <h2 style={styles.sectionTitle}>💰 Rice Wholesale Price</h2>
      <div style={styles.priceCard}>
        ₹ {ricePrice} <span style={{ fontSize: 16 }}>/ KG</span>
      </div>

      {/* FARMERS SECTION */}
      <h2 style={styles.sectionTitle}>👨‍🌾 Top Farmers Supplying</h2>
      <div style={styles.farmersGrid}>
        {farmers.map((f) => (
          <div key={f._id} style={styles.farmerCard}>
            <div>
              <b>{f.name}</b>
              <p style={styles.address}>{f.address}</p>
            </div>
            <div style={styles.phone}>📞 {f.phone}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: 30,
    fontFamily: "Segoe UI, Arial",
    background: "#f6f7fb",
    minHeight: "100vh"
  },

  title: {
    fontSize: 28,
    fontWeight: 800,
    marginBottom: 20
  },

  sectionTitle: {
    marginTop: 30,
    marginBottom: 12,
    fontWeight: 700
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 16
  },

  card: {
    background: "#fff",
    borderRadius: 14,
    padding: 20,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "0.2s"
  },

  productName: {
    fontSize: 18,
    fontWeight: 700
  },

  qty: {
    marginTop: 6,
    fontSize: 24,
    fontWeight: 800,
    color: "#2563eb"
  },

  priceCard: {
    background: "linear-gradient(135deg, #111827, #1f2933)",
    color: "#fff",
    padding: 24,
    borderRadius: 14,
    fontSize: 26,
    fontWeight: 800,
    width: 260,
    boxShadow: "0 6px 16px rgba(0,0,0,0.15)"
  },

  farmersGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 12
  },

  farmerCard: {
    background: "#fff",
    borderRadius: 12,
    padding: 16,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
  },

  address: {
    fontSize: 13,
    color: "#6b7280"
  },

  phone: {
    fontWeight: 700,
    color: "#16a34a"
  }
};

export default App;
