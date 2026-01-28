import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const statusOptions = [
    { value: "pending", label: "Pending", color: "#f59e0b", bgColor: "#fef3c7" },
    { value: "processing", label: "Processing", color: "#3b82f6", bgColor: "#dbeafe" },
    { value: "shipped", label: "Shipped", color: "#8b5cf6", bgColor: "#f3e8ff" },
    { value: "delivered", label: "Delivered", color: "#10b981", bgColor: "#d1fae5" },
    { value: "cancelled", label: "Cancelled", color: "#ef4444", bgColor: "#fee2e2" }
  ];

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/orders");
      setOrders(res.data || []);
      setError("");
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      setError("Failed to load orders. Using sample data.");
      // Sample data for demonstration
      setOrders([
        {
          _id: "1",
          orderId: "ORD-001",
          customerName: "Rahul Sharma",
          phone: "9876543210",
          email: "rahul@example.com",
          address: "123 Main St, Mumbai, Maharashtra",
          totalAmount: 2450,
          items: [
            { name: "Organic Tomatoes", price: 80, quantity: 10, total: 800 },
            { name: "Basmati Rice", price: 120, quantity: 5, total: 600 },
            { name: "Fresh Apples", price: 150, quantity: 7, total: 1050 }
          ],
          status: "pending",
          paymentMethod: "Credit Card",
          paymentStatus: "paid",
          orderDate: "2024-03-15T10:30:00Z",
          estimatedDelivery: "2024-03-20"
        },
        {
          _id: "2",
          orderId: "ORD-002",
          customerName: "Priya Patel",
          phone: "9876543211",
          email: "priya@example.com",
          address: "456 Park Ave, Delhi, Delhi",
          totalAmount: 1850,
          items: [
            { name: "Cow Milk", price: 60, quantity: 15, total: 900 },
            { name: "Fresh Spinach", price: 40, quantity: 8, total: 320 },
            { name: "Turmeric Powder", price: 250, quantity: 2, total: 500 },
            { name: "Potatoes", price: 30, quantity: 4, total: 130 }
          ],
          status: "processing",
          paymentMethod: "UPI",
          paymentStatus: "paid",
          orderDate: "2024-03-14T14:45:00Z",
          estimatedDelivery: "2024-03-19"
        },
        {
          _id: "3",
          orderId: "ORD-003",
          customerName: "Amit Kumar",
          phone: "9876543212",
          email: "amit@example.com",
          address: "789 Garden Rd, Bangalore, Karnataka",
          totalAmount: 3200,
          items: [
            { name: "Basmati Rice", price: 120, quantity: 10, total: 1200 },
            { name: "Organic Tomatoes", price: 80, quantity: 15, total: 1200 },
            { name: "Onions", price: 40, quantity: 20, total: 800 }
          ],
          status: "shipped",
          paymentMethod: "Cash on Delivery",
          paymentStatus: "pending",
          orderDate: "2024-03-13T09:15:00Z",
          estimatedDelivery: "2024-03-18"
        },
        {
          _id: "4",
          orderId: "ORD-004",
          customerName: "Sneha Gupta",
          phone: "9876543213",
          email: "sneha@example.com",
          address: "321 Lake View, Pune, Maharashtra",
          totalAmount: 950,
          items: [
            { name: "Fresh Apples", price: 150, quantity: 3, total: 450 },
            { name: "Bananas", price: 50, quantity: 10, total: 500 }
          ],
          status: "delivered",
          paymentMethod: "Credit Card",
          paymentStatus: "paid",
          orderDate: "2024-03-12T16:20:00Z",
          estimatedDelivery: "2024-03-17",
          deliveredDate: "2024-03-16"
        },
        {
          _id: "5",
          orderId: "ORD-005",
          customerName: "Vikram Singh",
          phone: "9876543214",
          email: "vikram@example.com",
          address: "654 Hillside, Hyderabad, Telangana",
          totalAmount: 1800,
          items: [
            { name: "Cow Milk", price: 60, quantity: 20, total: 1200 },
            { name: "Bread", price: 40, quantity: 15, total: 600 }
          ],
          status: "cancelled",
          paymentMethod: "UPI",
          paymentStatus: "refunded",
          orderDate: "2024-03-11T11:10:00Z",
          cancelledDate: "2024-03-12",
          reason: "Customer request"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/admin/order/${id}/status`, { status });
      setOrders(orders.map(o => o._id === id ? { ...o, status } : o));
      setSuccess(`Order status updated to ${status}`);
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Failed to update status:", error);
      setError("Failed to update order status");
      setTimeout(() => setError(""), 3000);
    }
  };

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.orderId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.phone?.includes(searchTerm) ||
      order.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusInfo = (status) => {
    return statusOptions.find(s => s.value === status) || statusOptions[0];
  };

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
    totalRevenue: orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0)
  };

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
      padding: "8px",
      borderRadius: "8px",
      transition: "all 0.2s ease",
      ":hover": { 
        backgroundColor: "#f1f5f9",
        color: "#2563eb" 
      }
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
      alignItems: "center",
      flexWrap: "wrap"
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
    filterSelect: {
      padding: "10px 16px",
      borderRadius: "8px",
      border: "1px solid #e2e8f0",
      fontSize: "14px",
      backgroundColor: "white",
      cursor: "pointer",
      transition: "all 0.2s ease",
      ":focus": {
        outline: "none",
        borderColor: "#2563eb",
        boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)"
      }
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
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
      ":hover": { 
        transform: "translateY(-2px)",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)"
      }
    },
    statValue: {
      fontSize: "24px",
      fontWeight: 700,
      color: "#1e293b",
      marginBottom: "4px"
    },
    statLabel: {
      fontSize: "14px",
      color: "#64748b",
      fontWeight: 500
    },
    ordersTable: {
      width: "100%",
      backgroundColor: "white",
      borderRadius: "12px",
      overflow: "hidden",
      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
      border: "1px solid #e2e8f0"
    },
    tableHeader: {
      display: "grid",
      gridTemplateColumns: "1fr 2fr 1.5fr 1fr 1.5fr 1.5fr",
      padding: "16px 24px",
      backgroundColor: "#f8fafc",
      borderBottom: "1px solid #e2e8f0",
      fontWeight: 600,
      color: "#374151",
      fontSize: "12px",
      textTransform: "uppercase",
      letterSpacing: "0.5px"
    },
    tableRow: {
      display: "grid",
      gridTemplateColumns: "1fr 2fr 1.5fr 1fr 1.5fr 1.5fr",
      padding: "16px 24px",
      borderBottom: "1px solid #f1f5f9",
      alignItems: "center",
      transition: "background-color 0.2s ease",
      ":hover": {
        backgroundColor: "#f8fafc"
      }
    },
    orderId: {
      fontWeight: 600,
      color: "#2563eb",
      cursor: "pointer",
      transition: "color 0.2s ease",
      ":hover": {
        color: "#1d4ed8",
        textDecoration: "underline"
      }
    },
    customerInfo: {
      display: "flex",
      flexDirection: "column",
      gap: "2px"
    },
    customerName: {
      fontWeight: 500,
      color: "#1e293b"
    },
    customerContact: {
      fontSize: "12px",
      color: "#64748b"
    },
    amount: {
      fontWeight: 600,
      color: "#1e293b"
    },
    statusBadge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "4px",
      padding: "6px 12px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: 600,
      textTransform: "capitalize"
    },
    statusSelect: {
      padding: "6px 12px",
      borderRadius: "6px",
      border: "1px solid #d1d5db",
      fontSize: "12px",
      backgroundColor: "white",
      cursor: "pointer",
      transition: "all 0.2s ease",
      ":focus": {
        outline: "none",
        borderColor: "#2563eb",
        boxShadow: "0 0 0 2px rgba(37, 99, 235, 0.1)"
      }
    },
    actionButton: {
      backgroundColor: "#eff6ff",
      color: "#2563eb",
      border: "1px solid #dbeafe",
      padding: "8px 16px",
      borderRadius: "6px",
      fontSize: "14px",
      fontWeight: 500,
      cursor: "pointer",
      transition: "all 0.2s ease",
      ":hover": {
        backgroundColor: "#dbeafe",
        transform: "translateY(-1px)"
      }
    },
    orderDetailsOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      backdropFilter: "blur(4px)"
    },
    orderDetailsContainer: {
      backgroundColor: "white",
      borderRadius: "16px",
      width: "90%",
      maxWidth: "800px",
      maxHeight: "90vh",
      overflowY: "auto",
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
    },
    orderDetailsHeader: {
      padding: "24px",
      borderBottom: "1px solid #e5e7eb",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    },
    orderDetailsTitle: {
      fontSize: "20px",
      fontWeight: 600,
      color: "#1e293b"
    },
    closeButton: {
      background: "none",
      border: "none",
      fontSize: "24px",
      cursor: "pointer",
      color: "#6b7280",
      padding: "4px",
      borderRadius: "6px",
      transition: "all 0.2s ease",
      ":hover": {
        backgroundColor: "#f3f4f6",
        color: "#374151"
      }
    },
    orderDetailsContent: {
      padding: "24px"
    },
    detailsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "24px",
      marginBottom: "32px"
    },
    detailsCard: {
      backgroundColor: "#f9fafb",
      borderRadius: "8px",
      padding: "20px"
    },
    detailsTitle: {
      fontSize: "14px",
      fontWeight: 500,
      color: "#6b7280",
      marginBottom: "8px",
      textTransform: "uppercase",
      letterSpacing: "0.5px"
    },
    detailsValue: {
      fontSize: "16px",
      fontWeight: 500,
      color: "#1e293b"
    },
    itemsTable: {
      width: "100%",
      borderCollapse: "collapse"
    },
    itemsHeader: {
      backgroundColor: "#f3f4f6",
      padding: "12px 16px",
      textAlign: "left",
      fontSize: "12px",
      fontWeight: 600,
      color: "#374151",
      textTransform: "uppercase"
    },
    itemsCell: {
      padding: "12px 16px",
      borderBottom: "1px solid #e5e7eb",
      fontSize: "14px"
    },
    totalRow: {
      backgroundColor: "#f9fafb",
      fontWeight: 600
    },
    loading: {
      textAlign: "center",
      padding: "60px",
      color: "#64748b",
      fontSize: "16px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "16px"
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
    },
    notification: {
      position: "fixed",
      top: "20px",
      right: "20px",
      zIndex: 1001,
      maxWidth: "400px"
    },
    successAlert: {
      backgroundColor: "#d1fae5",
      color: "#065f46",
      padding: "16px 24px",
      borderRadius: "8px",
      borderLeft: "4px solid #10b981",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      marginBottom: "10px"
    },
    errorAlert: {
      backgroundColor: "#fee2e2",
      color: "#dc2626",
      padding: "16px 24px",
      borderRadius: "8px",
      borderLeft: "4px solid #ef4444",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      marginBottom: "10px"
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
            animation: "spin 1s linear infinite"
          }}></div>
          <div>Loading orders...</div>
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
      
      {/* Notification Area */}
      <div style={styles.notification}>
        {success && (
          <div style={styles.successAlert}>
            <span style={{ fontSize: "20px" }}>✓</span>
            <div>
              <strong>Success!</strong>
              <div style={{ fontSize: "14px" }}>{success}</div>
            </div>
          </div>
        )}
        {error && (
          <div style={styles.errorAlert}>
            <span style={{ fontSize: "20px" }}>⚠️</span>
            <div>
              <strong>Error!</strong>
              <div style={{ fontSize: "14px" }}>{error}</div>
            </div>
          </div>
        )}
      </div>
      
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
              <span style={{ fontSize: "28px" }}>🛒</span>
              Orders Management
            </h1>
          </div>
          
          <div style={styles.headerActions}>
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="all">All Status</option>
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stats Overview */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{stats.total}</div>
            <div style={styles.statLabel}>Total Orders</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>₹{stats.totalRevenue}</div>
            <div style={styles.statLabel}>Total Revenue</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{stats.pending}</div>
            <div style={styles.statLabel}>Pending</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{stats.processing}</div>
            <div style={styles.statLabel}>Processing</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{stats.shipped}</div>
            <div style={styles.statLabel}>Shipped</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{stats.delivered}</div>
            <div style={styles.statLabel}>Delivered</div>
          </div>
        </div>

        {/* Orders Table */}
        {filteredOrders.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🛒</div>
            <div style={styles.emptyText}>
              {searchTerm || statusFilter !== "all" 
                ? 'No orders match your criteria' 
                : 'No orders found'}
            </div>
          </div>
        ) : (
          <div style={styles.ordersTable}>
            {/* Table Header */}
            <div style={styles.tableHeader}>
              <div>Order ID</div>
              <div>Customer</div>
              <div>Amount</div>
              <div>Date</div>
              <div>Status</div>
              <div>Actions</div>
            </div>

            {/* Table Rows */}
            {filteredOrders.map(order => {
              const statusInfo = getStatusInfo(order.status);
              
              return (
                <div key={order._id} style={styles.tableRow}>
                  <div 
                    style={styles.orderId}
                    onClick={() => viewOrderDetails(order)}
                  >
                    {order.orderId || `ORD-${order._id}`}
                  </div>
                  
                  <div style={styles.customerInfo}>
                    <div style={styles.customerName}>
                      {order.customerName || "Customer"}
                    </div>
                    <div style={styles.customerContact}>
                      {order.phone}
                    </div>
                  </div>
                  
                  <div style={styles.amount}>
                    ₹{order.totalAmount || 0}
                  </div>
                  
                  <div>
                    {formatDate(order.orderDate)}
                  </div>
                  
                  <div>
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: statusInfo.bgColor,
                      color: statusInfo.color
                    }}>
                      {statusInfo.label}
                    </span>
                  </div>
                  
                  <div style={{ display: "flex", gap: "8px" }}>
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      style={{
                        ...styles.statusSelect,
                        backgroundColor: statusInfo.bgColor,
                        color: statusInfo.color,
                        borderColor: statusInfo.bgColor
                      }}
                    >
                      {statusOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <button 
                      style={styles.actionButton}
                      onClick={() => viewOrderDetails(order)}
                    >
                      View
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Order Details Modal */}
        {showOrderDetails && selectedOrder && (
          <div style={styles.orderDetailsOverlay}>
            <div style={styles.orderDetailsContainer}>
              <div style={styles.orderDetailsHeader}>
                <h2 style={styles.orderDetailsTitle}>
                  Order Details: {selectedOrder.orderId || `ORD-${selectedOrder._id}`}
                </h2>
                <button 
                  style={styles.closeButton}
                  onClick={() => {
                    setShowOrderDetails(false);
                    setSelectedOrder(null);
                  }}
                >
                  ×
                </button>
              </div>
              
              <div style={styles.orderDetailsContent}>
                {/* Order Information */}
                <div style={styles.detailsGrid}>
                  <div style={styles.detailsCard}>
                    <div style={styles.detailsTitle}>Customer Information</div>
                    <div style={styles.detailsValue}>{selectedOrder.customerName}</div>
                    <div style={{ fontSize: "14px", color: "#6b7280", marginTop: "4px" }}>
                      📞 {selectedOrder.phone}
                    </div>
                    {selectedOrder.email && (
                      <div style={{ fontSize: "14px", color: "#6b7280", marginTop: "2px" }}>
                        ✉️ {selectedOrder.email}
                      </div>
                    )}
                    <div style={{ fontSize: "14px", color: "#6b7280", marginTop: "8px" }}>
                      {selectedOrder.address}
                    </div>
                  </div>
                  
                  <div style={styles.detailsCard}>
                    <div style={styles.detailsTitle}>Order Information</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6b7280" }}>Order Date</div>
                        <div style={styles.detailsValue}>
                          {formatDateTime(selectedOrder.orderDate)}
                        </div>
                      </div>
                      {selectedOrder.estimatedDelivery && (
                        <div>
                          <div style={{ fontSize: "12px", color: "#6b7280" }}>Estimated Delivery</div>
                          <div style={styles.detailsValue}>
                            {formatDate(selectedOrder.estimatedDelivery)}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div style={styles.detailsCard}>
                    <div style={styles.detailsTitle}>Payment & Status</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6b7280" }}>Payment Method</div>
                        <div style={styles.detailsValue}>
                          {selectedOrder.paymentMethod || "Not specified"}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6b7280" }}>Payment Status</div>
                        <div style={{
                          ...styles.detailsValue,
                          color: selectedOrder.paymentStatus === 'paid' ? '#10b981' : 
                                 selectedOrder.paymentStatus === 'pending' ? '#f59e0b' : '#ef4444'
                        }}>
                          {selectedOrder.paymentStatus || "Unknown"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "16px" }}>
                  Order Items ({selectedOrder.items?.length || 0})
                </h3>
                
                <table style={styles.itemsTable}>
                  <thead>
                    <tr>
                      <th style={styles.itemsHeader}>Product</th>
                      <th style={styles.itemsHeader}>Price</th>
                      <th style={styles.itemsHeader}>Quantity</th>
                      <th style={styles.itemsHeader}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items?.map((item, index) => (
                      <tr key={index}>
                        <td style={styles.itemsCell}>{item.name}</td>
                        <td style={styles.itemsCell}>₹{item.price}</td>
                        <td style={styles.itemsCell}>{item.quantity}</td>
                        <td style={styles.itemsCell}>₹{item.total}</td>
                      </tr>
                    ))}
                    <tr style={styles.totalRow}>
                      <td style={styles.itemsCell} colSpan="3">
                        <strong>Total Amount</strong>
                      </td>
                      <td style={styles.itemsCell}>
                        <strong>₹{selectedOrder.totalAmount}</strong>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* Order Status Update */}
                <div style={{ marginTop: "32px", padding: "20px", backgroundColor: "#f9fafb", borderRadius: "8px" }}>
                  <h4 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "12px" }}>
                    Update Order Status
                  </h4>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <select
                      value={selectedOrder.status}
                      onChange={(e) => {
                        const newStatus = e.target.value;
                        setSelectedOrder({ ...selectedOrder, status: newStatus });
                        updateStatus(selectedOrder._id, newStatus);
                      }}
                      style={{
                        padding: "10px 16px",
                        borderRadius: "8px",
                        border: "1px solid #d1d5db",
                        fontSize: "14px",
                        backgroundColor: "white",
                        cursor: "pointer",
                        flex: 1
                      }}
                    >
                      {statusOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <div style={{
                      ...styles.statusBadge,
                      backgroundColor: getStatusInfo(selectedOrder.status).bgColor,
                      color: getStatusInfo(selectedOrder.status).color,
                      padding: "10px 16px"
                    }}>
                      Current: {getStatusInfo(selectedOrder.status).label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}