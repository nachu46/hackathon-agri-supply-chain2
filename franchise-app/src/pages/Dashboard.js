import React, { useEffect, useState } from "react";
import { API } from "../api/api";

export default function Dashboard() {
  const [demand, setDemand] = useState(0);

  useEffect(() => {
    API.get("/demand/total-demand")
      .then(res => setDemand(res.data.totalDemand))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>📦 Franchise Dashboard</h1>

      <div style={{
        marginTop: 20,
        padding: 20,
        background: "#111",
        color: "#fff",
        borderRadius: 10,
        width: 250
      }}>
        <h3>Total Demand</h3>
        <h2>{demand}</h2>
      </div>
    </div>
  );
}
