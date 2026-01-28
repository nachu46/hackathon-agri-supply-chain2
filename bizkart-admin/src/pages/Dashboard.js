import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [farmers, setFarmers] = useState([]);
  const [franchises, setFranchises] = useState([]);
  const [wholesalers, setWholesalers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Try all API endpoints
      const [statsRes, farmersRes, franchisesRes, wholesalersRes, ordersRes, productsRes] = 
        await Promise.all([
          API.get("/admin/stats").catch(() => ({ data: {} })),
          API.get("/franchise/farmers").catch(() => ({ data: [] })),
          API.get("/admin/franchises").catch(() => ({ data: [] })),
          API.get("/admin/wholesalers").catch(() => ({ data: [] })),
          API.get("/admin/orders").catch(() => ({ data: [] })),
          API.get("/admin/products").catch(() => ({ data: [] }))
        ]);

      console.log("Dashboard Data Loaded");

      setStats(statsRes.data || {});
      setFarmers(farmersRes.data || []);
      setFranchises(franchisesRes.data || []);
      setWholesalers(wholesalersRes.data || []);
      setOrders(ordersRes.data || []);
      setProducts(productsRes.data || []);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        height: "100vh",
        background: "#f8fafc" 
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: "50px",
            height: "50px",
            border: "4px solid #e2e8f0",
            borderTopColor: "#10b981",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 20px"
          }}></div>
          <p style={{ color: "#64748b", fontSize: "16px" }}>Loading dashboard data...</p>
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // Calculate real counts from data
  const realStats = {
    farmers: stats.farmers || farmers.length,
    franchises: stats.franchises || franchises.length,
    wholesalers: stats.wholesalers || wholesalers.length,
    orders: stats.orders || orders.length,
    products: stats.products || products.length,
    revenue: stats.totalRevenue || 0
  };

  return (
    <div style={{ 
      padding: "24px", 
      background: "#f8fafc", 
      minHeight: "100vh" 
    }}>
      {/* Header */}
      <div style={{ marginBottom: "30px" }}>
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px"
        }}>
          <div>
            <h1 style={{ 
              fontWeight: 800, 
              fontSize: "28px", 
              color: "#1e293b",
              marginBottom: "8px"
            }}>
              👑 Dashboard
            </h1>
            <p style={{ color: "#64748b", fontSize: "14px" }}>
              Manage your business • Total Items: {realStats.farmers + realStats.franchises + realStats.wholesalers + realStats.products}
            </p>
          </div>
          <button
            onClick={loadData}
            style={{
              padding: "10px 16px",
              background: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px"
            }}
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards - Now 6 Cards */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
        gap: "16px", 
        marginBottom: "30px" 
      }}>
        <StatCard 
          title="Farmers" 
          value={realStats.farmers} 
          icon="👨‍🌾"
          color="#3b82f6"
          onClick={() => navigate("/farmers")}
        />
        
        <StatCard 
          title="Franchises" 
          value={realStats.franchises} 
          icon="🏢"
          color="#10b981"
          onClick={() => navigate("/franchises")}
        />
        
        <StatCard 
          title="Wholesalers" 
          value={realStats.wholesalers} 
          icon="🏭"
          color="#8b5cf6"
          onClick={() => navigate("/wholesalers")}
        />
        
        <StatCard 
          title="Products" 
          value={realStats.products} 
          icon="🥦"
          color="#ef4444"
          onClick={() => navigate("/products")}
        />
        
        <StatCard 
          title="Orders" 
          value={realStats.orders} 
          icon="📦"
          color="#f59e0b"
          onClick={() => navigate("/orders")}
        />
        
        <StatCard 
          title="Revenue" 
          value={`₹${realStats.revenue.toLocaleString()}`} 
          icon="💰"
          color="#059669"
        />
      </div>

      {/* 4 Main Sections Grid - Now includes Products */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", 
        gap: "20px" 
      }}>
        {/* Farmers Section */}
        <div style={{
          background: "white",
          borderRadius: "12px",
          border: "1px solid #e2e8f0",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
        }}>
          <div style={{ 
            padding: "20px", 
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <h2 style={{ fontWeight: 600, fontSize: "18px", color: "#1e293b" }}>
              👨‍🌾 Farmers
            </h2>
            <button
              onClick={() => navigate("/farmers")}
              style={{
                padding: "6px 12px",
                background: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              View All
            </button>
          </div>
          
          <div>
            {farmers.slice(0, 5).map(farmer => (
              <div 
                key={farmer._id}
                style={{
                  padding: "16px 20px",
                  borderBottom: "1px solid #f1f5f9",
                  cursor: "pointer",
                  transition: "background 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px"
                }}
                onClick={() => navigate(`/farmers/${farmer._id}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#f8fafc";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <div style={{
                  width: "36px",
                  height: "36px",
                  background: "#dbeafe",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "#1e40af"
                }}>
                  {farmer.name?.charAt(0) || "F"}
                </div>
                <div>
                  <div style={{ fontWeight: 500, color: "#1e293b", fontSize: "15px" }}>
                    {farmer.name}
                  </div>
                  {farmer.phone && (
                    <div style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>
                      📞 {farmer.phone}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {farmers.length === 0 && (
              <div style={{ padding: "30px 20px", textAlign: "center", color: "#94a3b8" }}>
                No farmers found
              </div>
            )}
          </div>
        </div>

        {/* Franchises Section */}
        <div style={{
          background: "white",
          borderRadius: "12px",
          border: "1px solid #e2e8f0",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
        }}>
          <div style={{ 
            padding: "20px", 
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <h2 style={{ fontWeight: 600, fontSize: "18px", color: "#1e293b" }}>
              🏢 Franchises
            </h2>
            <button
              onClick={() => navigate("/franchises")}
              style={{
                padding: "6px 12px",
                background: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              View All
            </button>
          </div>
          
          <div>
            {franchises.slice(0, 5).map(franchise => (
              <div 
                key={franchise._id}
                style={{
                  padding: "16px 20px",
                  borderBottom: "1px solid #f1f5f9",
                  cursor: "pointer",
                  transition: "background 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px"
                }}
                onClick={() => navigate(`/franchises/${franchise._id}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#f8fafc";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <div style={{
                  width: "36px",
                  height: "36px",
                  background: "#dcfce7",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "#065f46"
                }}>
                  {franchise.name?.charAt(0) || "F"}
                </div>
                <div>
                  <div style={{ fontWeight: 500, color: "#1e293b", fontSize: "15px" }}>
                    {franchise.name}
                  </div>
                  {franchise.phone && (
                    <div style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>
                      📞 {franchise.phone}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {franchises.length === 0 && (
              <div style={{ padding: "30px 20px", textAlign: "center", color: "#94a3b8" }}>
                No franchises found
              </div>
            )}
          </div>
        </div>

        {/* Wholesalers Section */}
        <div style={{
          background: "white",
          borderRadius: "12px",
          border: "1px solid #e2e8f0",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
        }}>
          <div style={{ 
            padding: "20px", 
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <h2 style={{ fontWeight: 600, fontSize: "18px", color: "#1e293b" }}>
              🏭 Wholesalers
            </h2>
            <button
              onClick={() => navigate("/wholesalers")}
              style={{
                padding: "6px 12px",
                background: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              View All
            </button>
          </div>
          
          <div>
            {wholesalers.slice(0, 5).map(wholesaler => (
              <div 
                key={wholesaler._id}
                style={{
                  padding: "16px 20px",
                  borderBottom: "1px solid #f1f5f9",
                  cursor: "pointer",
                  transition: "background 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px"
                }}
                onClick={() => navigate(`/wholesalers/${wholesaler._id}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#f8fafc";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <div style={{
                  width: "36px",
                  height: "36px",
                  background: "#f3e8ff",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "#6d28d9"
                }}>
                  {wholesaler.name?.charAt(0) || "W"}
                </div>
                <div>
                  <div style={{ fontWeight: 500, color: "#1e293b", fontSize: "15px" }}>
                    {wholesaler.name}
                  </div>
                  {wholesaler.phone && (
                    <div style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>
                      📞 {wholesaler.phone}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {wholesalers.length === 0 && (
              <div style={{ padding: "30px 20px", textAlign: "center", color: "#94a3b8" }}>
                No wholesalers found
              </div>
            )}
          </div>
        </div>

        {/* Products Section - NEW */}
        <div style={{
          background: "white",
          borderRadius: "12px",
          border: "1px solid #e2e8f0",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
        }}>
          <div style={{ 
            padding: "20px", 
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <h2 style={{ fontWeight: 600, fontSize: "18px", color: "#1e293b" }}>
              🥦 Products
            </h2>
            <button
              onClick={() => navigate("/products")}
              style={{
                padding: "6px 12px",
                background: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              View All
            </button>
          </div>
          
          <div>
            {products.slice(0, 5).map(product => {
              const stockColor = (product.stock || 0) > 10 ? "#10b981" : 
                                (product.stock || 0) > 0 ? "#f59e0b" : "#ef4444";
              
              return (
                <div 
                  key={product._id}
                  style={{
                    padding: "16px 20px",
                    borderBottom: "1px solid #f1f5f9",
                    cursor: "pointer",
                    transition: "background 0.2s ease",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                  onClick={() => navigate(`/products/${product._id}`)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#f8fafc";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 500, color: "#1e293b", fontSize: "15px" }}>
                      {product.name}
                    </div>
                    <div style={{ 
                      display: "flex", 
                      alignItems: "center", 
                      gap: "8px", 
                      marginTop: "4px",
                      flexWrap: "wrap"
                    }}>
                      <span style={{ 
                        padding: "2px 8px", 
                        background: "#e2e8f0", 
                        color: "#475569",
                        borderRadius: "12px",
                        fontSize: "11px"
                      }}>
                        {product.category || "Uncategorized"}
                      </span>
                      <span style={{ 
                        padding: "2px 8px", 
                        background: `${stockColor}20`, 
                        color: stockColor,
                        borderRadius: "12px",
                        fontSize: "11px"
                      }}>
                        Stock: {product.stock || 0}
                      </span>
                    </div>
                  </div>
                  <div style={{ 
                    fontWeight: 700, 
                    color: "#1e293b",
                    fontSize: "15px"
                  }}>
                    ₹{parseFloat(product.price || 0).toLocaleString()}
                  </div>
                </div>
              );
            })}
            
            {products.length === 0 && (
              <div style={{ padding: "30px 20px", textAlign: "center", color: "#94a3b8" }}>
                No products found
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Orders Section - Full Width */}
      <div style={{ marginTop: "30px" }}>
        <div style={{
          background: "white",
          borderRadius: "12px",
          border: "1px solid #e2e8f0",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
        }}>
          <div style={{ 
            padding: "20px", 
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <div>
              <h2 style={{ fontWeight: 600, fontSize: "18px", color: "#1e293b" }}>
                📦 Recent Orders ({orders.length})
              </h2>
              <div style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>
                Click any order to view details
              </div>
            </div>
            <button
              onClick={() => navigate("/orders")}
              style={{
                padding: "6px 12px",
                background: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              View All Orders
            </button>
          </div>
          
          <div>
            {orders.slice(0, 8).map(order => {
              const statusColor = 
                order.status === 'completed' ? '#10b981' :
                order.status === 'pending' ? '#f59e0b' :
                order.status === 'cancelled' ? '#ef4444' :
                '#6b7280';

              return (
                <div 
                  key={order._id}
                  style={{
                    padding: "16px 20px",
                    borderBottom: "1px solid #f1f5f9",
                    cursor: "pointer",
                    transition: "background 0.2s ease",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                  onClick={() => navigate(`/orders/${order._id}`)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#f8fafc";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 500, color: "#1e293b", fontSize: "15px" }}>
                      {order.customerName || "Customer"}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                      <span style={{ 
                        padding: "2px 8px", 
                        background: `${statusColor}20`, 
                        color: statusColor,
                        borderRadius: "12px",
                        fontSize: "11px",
                        fontWeight: "500"
                      }}>
                        {order.status || "Processing"}
                      </span>
                      <span style={{ fontSize: "12px", color: "#64748b" }}>
                        Order #{order._id?.slice(-6) || "N/A"}
                      </span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 700, fontSize: "16px", color: "#1e293b" }}>
                      ₹{order.totalAmount || 0}
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>
                      {new Date(order.createdAt || Date.now()).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              );
            })}
            
            {orders.length === 0 && (
              <div style={{ padding: "30px 20px", textAlign: "center", color: "#94a3b8" }}>
                No orders found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
const StatCard = ({ title, value, icon, color, onClick }) => (
  <div 
    style={{
      background: "white",
      padding: "20px",
      borderRadius: "12px",
      border: "1px solid #e2e8f0",
      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      cursor: onClick ? "pointer" : "default",
      transition: "all 0.2s ease",
      textAlign: "center"
    }}
    onClick={onClick}
    onMouseEnter={onClick ? (e) => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.1)";
      e.currentTarget.style.borderColor = color;
    } : null}
    onMouseLeave={onClick ? (e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)";
      e.currentTarget.style.borderColor = "#e2e8f0";
    } : null}
  >
    <div style={{ fontSize: "14px", color: "#64748b", marginBottom: "8px" }}>
      {title}
    </div>
    <div style={{ 
      fontSize: "24px", 
      fontWeight: 700, 
      color: "#1e293b",
      marginBottom: "8px"
    }}>
      {value}
    </div>
    <div style={{
      width: "40px",
      height: "40px",
      borderRadius: "10px",
      background: `${color}20`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
      margin: "0 auto"
    }}>
      {icon}
    </div>
  </div>
);