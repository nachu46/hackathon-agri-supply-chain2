import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Farmers() {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newFarmer, setNewFarmer] = useState({
    name: "",
    phone: "",
    location: "",
    email: "",
    farmSize: "",
    crops: ""
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchFarmers();
  }, []);

  const fetchFarmers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/farmers");
      setFarmers(res.data);
    } catch (error) {
      console.error("Failed to fetch farmers:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteFarmer = async (id) => {
    if (window.confirm("Are you sure you want to delete this farmer?")) {
      try {
        await API.delete(`/admin/farmer/${id}`);
        setFarmers(farmers.filter(f => f._id !== id));
      } catch (error) {
        console.error("Failed to delete farmer:", error);
      }
    }
  };

  const handleAddFarmer = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/admin/farmers", newFarmer);
      setFarmers([...farmers, res.data]);
      setNewFarmer({ name: "", phone: "", location: "", email: "", farmSize: "", crops: "" });
      setShowAddForm(false);
    } catch (error) {
      console.error("Failed to add farmer:", error);
    }
  };

  const filteredFarmers = farmers.filter(farmer =>
    farmer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    farmer.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    farmer.phone?.includes(searchTerm)
  );

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f8fafc",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif",
      padding: "24px"
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "24px",
      flexWrap: "wrap",
      gap: "16px"
    },
    headerLeft: {
      display: "flex",
      alignItems: "center",
      gap: "12px"
    },
    backButton: {
      background: "none",
      border: "none",
      fontSize: "24px",
      cursor: "pointer",
      color: "#64748b",
      transition: "color 0.2s ease",
      ":hover": { color: "#2563eb" }
    },
    title: {
      fontSize: "28px",
      fontWeight: 700,
      color: "#1e293b",
      display: "flex",
      alignItems: "center",
      gap: "12px"
    },
    headerActions: {
      display: "flex",
      gap: "12px",
      alignItems: "center"
    },
    searchInput: {
      padding: "10px 16px",
      borderRadius: "8px",
      border: "1px solid #e2e8f0",
      fontSize: "14px",
      width: "240px",
      transition: "all 0.2s ease",
      ":focus": {
        outline: "none",
        borderColor: "#2563eb",
        boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)"
      }
    },
    addButton: {
      backgroundColor: "#10b981",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: 600,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      transition: "all 0.2s ease",
      ":hover": {
        backgroundColor: "#059669",
        transform: "translateY(-1px)"
      }
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "16px",
      marginBottom: "24px"
    },
    statCard: {
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "20px",
      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
      border: "1px solid #e2e8f0",
      transition: "transform 0.2s ease",
      ":hover": { transform: "translateY(-2px)" }
    },
    statValue: {
      fontSize: "28px",
      fontWeight: 700,
      color: "#1e293b",
      marginBottom: "4px"
    },
    statLabel: {
      fontSize: "14px",
      color: "#64748b",
      fontWeight: 500
    },
    farmersGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
      gap: "20px",
      marginTop: "24px"
    },
    farmerCard: {
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "20px",
      border: "1px solid #e2e8f0",
      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
      transition: "all 0.2s ease",
      ":hover": {
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        transform: "translateY(-2px)"
      }
    },
    farmerHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: "16px"
    },
    farmerInfo: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "8px"
    },
    farmerAvatar: {
      width: "48px",
      height: "48px",
      backgroundColor: "#dbeafe",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
      color: "#1d4ed8",
      fontWeight: 600
    },
    farmerName: {
      fontSize: "18px",
      fontWeight: 600,
      color: "#1e293b",
      marginBottom: "2px"
    },
    farmerStats: {
      display: "flex",
      gap: "16px",
      marginTop: "16px",
      paddingTop: "16px",
      borderTop: "1px solid #f1f5f9"
    },
    statItem: {
      textAlign: "center"
    },
    statNumber: {
      fontSize: "16px",
      fontWeight: 600,
      color: "#1e293b"
    },
    statTitle: {
      fontSize: "12px",
      color: "#64748b"
    },
    actionButtons: {
      display: "flex",
      gap: "8px",
      marginTop: "16px"
    },
    deleteButton: {
      backgroundColor: "#fef2f2",
      color: "#dc2626",
      border: "1px solid #fecaca",
      padding: "8px 16px",
      borderRadius: "6px",
      fontSize: "14px",
      fontWeight: 500,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      transition: "all 0.2s ease",
      ":hover": {
        backgroundColor: "#fecaca",
        transform: "translateY(-1px)"
      }
    },
    editButton: {
      backgroundColor: "#eff6ff",
      color: "#2563eb",
      border: "1px solid #dbeafe",
      padding: "8px 16px",
      borderRadius: "6px",
      fontSize: "14px",
      fontWeight: 500,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      transition: "all 0.2s ease",
      ":hover": {
        backgroundColor: "#dbeafe",
        transform: "translateY(-1px)"
      }
    },
    formOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    },
    formContainer: {
      backgroundColor: "white",
      borderRadius: "16px",
      padding: "32px",
      width: "90%",
      maxWidth: "500px",
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
    },
    formTitle: {
      fontSize: "24px",
      fontWeight: 600,
      color: "#1e293b",
      marginBottom: "24px",
      display: "flex",
      alignItems: "center",
      gap: "12px"
    },
    formGroup: {
      marginBottom: "20px"
    },
    formLabel: {
      display: "block",
      fontSize: "14px",
      fontWeight: 500,
      color: "#374151",
      marginBottom: "8px"
    },
    formInput: {
      width: "100%",
      padding: "10px 14px",
      borderRadius: "8px",
      border: "1px solid #d1d5db",
      fontSize: "14px",
      transition: "all 0.2s ease",
      ":focus": {
        outline: "none",
        borderColor: "#2563eb",
        boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)"
      }
    },
    formActions: {
      display: "flex",
      gap: "12px",
      marginTop: "32px"
    },
    submitButton: {
      backgroundColor: "#10b981",
      color: "white",
      border: "none",
      padding: "12px 24px",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: 600,
      cursor: "pointer",
      flex: 1,
      transition: "all 0.2s ease",
      ":hover": {
        backgroundColor: "#059669",
        transform: "translateY(-1px)"
      }
    },
    cancelButton: {
      backgroundColor: "#f3f4f6",
      color: "#374151",
      border: "1px solid #d1d5db",
      padding: "12px 24px",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: 600,
      cursor: "pointer",
      flex: 1,
      transition: "all 0.2s ease",
      ":hover": {
        backgroundColor: "#e5e7eb",
        transform: "translateY(-1px)"
      }
    },
    loading: {
      textAlign: "center",
      padding: "60px",
      color: "#64748b",
      fontSize: "16px"
    },
    emptyState: {
      textAlign: "center",
      padding: "60px",
      backgroundColor: "white",
      borderRadius: "12px",
      border: "2px dashed #e5e7eb",
      marginTop: "24px"
    },
    emptyIcon: {
      fontSize: "48px",
      marginBottom: "16px",
      opacity: 0.5
    },
    emptyText: {
      color: "#6b7280",
      fontSize: "16px",
      marginBottom: "12px"
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>
          <div style={{
            width: "48px",
            height: "48px",
            border: "4px solid #e2e8f0",
            borderTopColor: "#3b82f6",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 16px"
          }}></div>
          Loading farmers...
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <button 
              style={styles.backButton}
              onClick={() => navigate("/")}
              title="Back to Dashboard"
            >
              ←
            </button>
            <h1 style={styles.title}>
              <span style={{ fontSize: "28px" }}>👨‍🌾</span>
              Farmers Management
            </h1>
          </div>
          
          <div style={styles.headerActions}>
            <input
              type="text"
              placeholder="Search farmers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />
            <button 
              style={styles.addButton}
              onClick={() => setShowAddForm(true)}
            >
              <span>+</span>
              Add Farmer
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{farmers.length}</div>
            <div style={styles.statLabel}>Total Farmers</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>
              {farmers.filter(f => f.status === 'active').length}
            </div>
            <div style={styles.statLabel}>Active</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>
              {new Set(farmers.map(f => f.location)).size}
            </div>
            <div style={styles.statLabel}>Locations</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>
              {Math.round(farmers.reduce((acc, f) => acc + (f.productsCount || 0), 0) / farmers.length) || 0}
            </div>
            <div style={styles.statLabel}>Avg Products</div>
          </div>
        </div>

        {/* Farmers Grid */}
        {filteredFarmers.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>👨‍🌾</div>
            <div style={styles.emptyText}>
              {searchTerm ? 'No farmers match your search' : 'No farmers found'}
            </div>
            <button 
              style={styles.addButton}
              onClick={() => setShowAddForm(true)}
            >
              <span>+</span>
              Add First Farmer
            </button>
          </div>
        ) : (
          <div style={styles.farmersGrid}>
            {filteredFarmers.map(farmer => (
              <div key={farmer._id} style={styles.farmerCard}>
                <div style={styles.farmerHeader}>
                  <div style={{ flex: 1 }}>
                    <div style={styles.farmerInfo}>
                      <div style={styles.farmerAvatar}>
                        {farmer.name?.[0]?.toUpperCase() || "F"}
                      </div>
                      <div>
                        <div style={styles.farmerName}>
                          {farmer.name || "Unnamed Farmer"}
                        </div>
                        <div style={{ color: "#64748b", fontSize: "14px" }}>
                          📍 {farmer.location || "No location"}
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ marginTop: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                        <span style={{ fontSize: "14px", color: "#64748b" }}>📞</span>
                        <span style={{ color: "#1e293b" }}>{farmer.phone || "No phone"}</span>
                      </div>
                      {farmer.email && (
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ fontSize: "14px", color: "#64748b" }}>✉️</span>
                          <span style={{ color: "#1e293b" }}>{farmer.email}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {farmer.crops && (
                  <div style={{ 
                    marginTop: "12px", 
                    padding: "8px 12px", 
                    backgroundColor: "#f0fdf4", 
                    borderRadius: "8px",
                    fontSize: "14px"
                  }}>
                    <strong>Crops:</strong> {farmer.crops}
                  </div>
                )}

                <div style={styles.farmerStats}>
                  <div style={styles.statItem}>
                    <div style={styles.statNumber}>{farmer.productsCount || 0}</div>
                    <div style={styles.statTitle}>Products</div>
                  </div>
                  <div style={styles.statItem}>
                    <div style={styles.statNumber}>{farmer.ordersCount || 0}</div>
                    <div style={styles.statTitle}>Orders</div>
                  </div>
                  <div style={styles.statItem}>
                    <div style={{
                      ...styles.statNumber,
                      color: farmer.status === 'active' ? '#10b981' : '#ef4444'
                    }}>
                      {farmer.status || 'inactive'}
                    </div>
                    <div style={styles.statTitle}>Status</div>
                  </div>
                </div>

                <div style={styles.actionButtons}>
                  <button 
                    style={styles.editButton}
                    onClick={() => console.log('Edit', farmer._id)}
                  >
                    ✏️ Edit
                  </button>
                  <button 
                    style={styles.deleteButton}
                    onClick={() => deleteFarmer(farmer._id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Farmer Form Modal */}
        {showAddForm && (
          <div style={styles.formOverlay}>
            <div style={styles.formContainer}>
              <h2 style={styles.formTitle}>
                <span style={{ fontSize: "24px" }}>👨‍🌾</span>
                Add New Farmer
              </h2>
              
              <form onSubmit={handleAddFarmer}>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Full Name</label>
                  <input
                    type="text"
                    value={newFarmer.name}
                    onChange={(e) => setNewFarmer({...newFarmer, name: e.target.value})}
                    placeholder="Enter farmer's name"
                    style={styles.formInput}
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Phone Number</label>
                  <input
                    type="tel"
                    value={newFarmer.phone}
                    onChange={(e) => setNewFarmer({...newFarmer, phone: e.target.value})}
                    placeholder="Enter phone number"
                    style={styles.formInput}
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Email Address</label>
                  <input
                    type="email"
                    value={newFarmer.email}
                    onChange={(e) => setNewFarmer({...newFarmer, email: e.target.value})}
                    placeholder="Enter email address"
                    style={styles.formInput}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Location</label>
                  <input
                    type="text"
                    value={newFarmer.location}
                    onChange={(e) => setNewFarmer({...newFarmer, location: e.target.value})}
                    placeholder="Enter location"
                    style={styles.formInput}
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Farm Size (acres)</label>
                  <input
                    type="number"
                    value={newFarmer.farmSize}
                    onChange={(e) => setNewFarmer({...newFarmer, farmSize: e.target.value})}
                    placeholder="Enter farm size"
                    style={styles.formInput}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Crops (comma-separated)</label>
                  <input
                    type="text"
                    value={newFarmer.crops}
                    onChange={(e) => setNewFarmer({...newFarmer, crops: e.target.value})}
                    placeholder="e.g., Wheat, Rice, Vegetables"
                    style={styles.formInput}
                  />
                </div>

                <div style={styles.formActions}>
                  <button 
                    type="button" 
                    style={styles.cancelButton}
                    onClick={() => setShowAddForm(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    style={styles.submitButton}
                  >
                    Add Farmer
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}