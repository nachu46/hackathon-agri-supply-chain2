import { useEffect, useState } from "react";
import API from "../services/api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ 
    name: "", 
    price: "", 
    stock: "", 
    farmerId: "", 
    image: null 
  });
  const [editingId, setEditingId] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    loadProducts();
    // Mock categories - replace with API call if you have categories endpoint
    setCategories(["Vegetables", "Fruits", "Dairy", "Grains", "Meat", "Other"]);
  }, []);

  const loadProducts = () => {
    setLoading(true);
    API.get("/admin/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error("Error loading products:", err))
      .finally(() => setLoading(false));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }
      
      setForm({ ...form, image: file });
      
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!form.name || !form.price || !form.stock || !form.farmerId) {
      alert("Please fill in all required fields");
      return;
    }

    // For file uploads, use FormData
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('price', form.price);
    formData.append('stock', form.stock);
    formData.append('farmerId', form.farmerId);
    formData.append('category', category);
    if (form.image) {
      formData.append('image', form.image);
    }

    setLoading(true);
    try {
      if (editingId) {
        await API.put(`/product/update/${editingId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await API.post("/product/add", formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      
      resetForm();
      loadProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Error saving product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({ name: "", price: "", stock: "", farmerId: "", image: null });
    setImagePreview("");
    setEditingId(null);
    setCategory("");
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setLoading(true);
      try {
        await API.delete(`/admin/product/${id}`);
        loadProducts();
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Error deleting product. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  const editProduct = (p) => {
    setForm({ 
      name: p.name, 
      price: p.price, 
      stock: p.stock, 
      farmerId: p.farmerId, 
      image: null 
    });
    setImagePreview(p.imageUrl || p.image || "");
    setEditingId(p._id);
    setCategory(p.category || "");
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>📦 Products Management</h2>
        <div style={styles.stats}>
          <span style={styles.statItem}>Total: {products.length} products</span>
          <span style={styles.statItem}>📈 Manage Inventory</span>
        </div>
      </div>

      {/* FORM SECTION */}
      <div style={styles.formCard}>
        <h3 style={styles.formTitle}>
          {editingId ? "✏️ Edit Product" : "➕ Add New Product"}
        </h3>
        
        <div style={styles.formGrid}>
          {/* Left Column - Text Inputs */}
          <div style={styles.inputGroup}>
            <div style={styles.inputRow}>
              <input 
                style={styles.input}
                placeholder="Product Name *"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </div>
            
            <div style={styles.inputRow}>
              <input 
                style={styles.input}
                placeholder="Price (₹) *"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
              />
              
              <input 
                style={styles.input}
                placeholder="Stock *"
                type="number"
                min="0"
                value={form.stock}
                onChange={e => setForm({ ...form, stock: e.target.value })}
              />
            </div>
            
            <div style={styles.inputRow}>
              <input 
                style={styles.input}
                placeholder="Farmer ID *"
                value={form.farmerId}
                onChange={e => setForm({ ...form, farmerId: e.target.value })}
              />
              
              <select 
                style={styles.select}
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                <option value="">Select Category</option>
                {categories.map((cat, index) => (
                  <option key={index} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Right Column - Image Upload */}
          <div style={styles.imageSection}>
            <div style={styles.imageUploadCard}>
              <div style={styles.imageUploadHeader}>
                <span style={styles.imageUploadTitle}>Product Image</span>
                <label style={styles.fileInputLabel}>
                  <input 
                    type="file"
                    style={styles.fileInput}
                    onChange={handleImageChange}
                    accept="image/*"
                  />
                  📸 Upload
                </label>
              </div>
              
              {imagePreview ? (
                <div style={styles.imagePreviewContainer}>
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    style={styles.imagePreview}
                  />
                  <button 
                    style={styles.removeImageBtn}
                    onClick={() => {
                      setImagePreview("");
                      setForm({ ...form, image: null });
                    }}
                  >
                    Remove Image
                  </button>
                </div>
              ) : (
                <div style={styles.uploadPlaceholder}>
                  <div style={styles.uploadIcon}>🖼️</div>
                  <span style={styles.uploadText}>Click to upload image</span>
                  <span style={styles.uploadHint}>PNG, JPG up to 5MB</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div style={styles.formActions}>
          <button 
            style={editingId ? styles.updateButton : styles.submitButton}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "⏳ Processing..." : (editingId ? "✅ Update Product" : "➕ Add Product")}
          </button>
          
          {editingId && (
            <button 
              style={styles.cancelButton}
              onClick={resetForm}
              disabled={loading}
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* PRODUCTS LIST */}
      <div style={styles.productsSection}>
        <div style={styles.sectionHeader}>
          <h3 style={styles.sectionTitle}>📋 All Products ({products.length})</h3>
          {loading && <span style={styles.loadingText}>Loading...</span>}
        </div>
        
        {products.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📦</div>
            <h4 style={styles.emptyTitle}>No products yet</h4>
            <p style={styles.emptyText}>Add your first product using the form above</p>
          </div>
        ) : (
          <div style={styles.productsGrid}>
            {products.map(p => (
              <div key={p._id} style={styles.productCard}>
                {/* Product Image */}
                <div style={styles.productImageContainer}>
                  {p.imageUrl || p.image ? (
                    <img 
                      src={p.imageUrl || p.image} 
                      alt={p.name}
                      style={styles.productImage}
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
                      }}
                    />
                  ) : (
                    <div style={styles.noImage}>
                      <span>🖼️</span>
                      <span style={styles.noImageText}>No Image</span>
                    </div>
                  )}
                  <div style={styles.imageOverlay}>
                    {p.stock > 0 ? (
                      <span style={styles.inStock}>In Stock: {p.stock}</span>
                    ) : (
                      <span style={styles.outOfStock}>Out of Stock</span>
                    )}
                  </div>
                </div>
                
                {/* Product Info */}
                <div style={styles.productInfo}>
                  <div style={styles.productHeader}>
                    <h4 style={styles.productName}>{p.name}</h4>
                    <span style={styles.productPrice}>₹{p.price}</span>
                  </div>
                  
                  <div style={styles.productMeta}>
                    <span style={styles.productCategory}>
                      📁 {p.category || "Uncategorized"}
                    </span>
                    <span style={styles.productFarmer}>
                      👨‍🌾 Farmer ID: {p.farmerId}
                    </span>
                  </div>
                  
                  <div style={styles.productActions}>
                    <button 
                      style={styles.editButton}
                      onClick={() => editProduct(p)}
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      style={styles.deleteButton}
                      onClick={() => deleteProduct(p._id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: {
    padding: "24px",
    maxWidth: "1400px",
    margin: "0 auto",
    backgroundColor: "#f8fafc",
    minHeight: "100vh"
  },
  
  header: {
    marginBottom: "32px",
    paddingBottom: "16px",
    borderBottom: "2px solid #e2e8f0"
  },
  
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "12px"
  },
  
  stats: {
    display: "flex",
    gap: "20px",
    color: "#64748b"
  },
  
  statItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  
  formCard: {
    backgroundColor: "white",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    marginBottom: "32px",
    border: "1px solid #e2e8f0"
  },
  
  formTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#334155",
    marginBottom: "24px"
  },
  
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "32px",
    marginBottom: "24px"
  },
  
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  
  inputRow: {
    display: "flex",
    gap: "16px"
  },
  
  input: {
    flex: 1,
    padding: "12px 16px",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "16px",
    transition: "border-color 0.3s ease",
    outline: "none"
  },
  
  select: {
    flex: 1,
    padding: "12px 16px",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "16px",
    backgroundColor: "white",
    outline: "none",
    cursor: "pointer"
  },
  
  imageSection: {
    display: "flex",
    alignItems: "flex-start"
  },
  
  imageUploadCard: {
    width: "100%",
    border: "2px dashed #cbd5e1",
    borderRadius: "12px",
    padding: "20px",
    backgroundColor: "#f8fafc",
    transition: "border-color 0.3s ease"
  },
  
  imageUploadHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px"
  },
  
  imageUploadTitle: {
    fontWeight: "600",
    color: "#475569"
  },
  
  fileInputLabel: {
    display: "inline-block",
    padding: "8px 16px",
    backgroundColor: "#3b82f6",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "14px",
    transition: "background-color 0.3s ease"
  },
  
  fileInput: {
    display: "none"
  },
  
  imagePreviewContainer: {
    textAlign: "center"
  },
  
  imagePreview: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "12px"
  },
  
  removeImageBtn: {
    padding: "8px 16px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500"
  },
  
  uploadPlaceholder: {
    textAlign: "center",
    padding: "40px 20px",
    color: "#94a3b8"
  },
  
  uploadIcon: {
    fontSize: "48px",
    marginBottom: "12px"
  },
  
  uploadText: {
    display: "block",
    fontWeight: "500",
    marginBottom: "8px"
  },
  
  uploadHint: {
    fontSize: "14px"
  },
  
  formActions: {
    display: "flex",
    gap: "16px",
    paddingTop: "20px",
    borderTop: "1px solid #e2e8f0"
  },
  
  submitButton: {
    padding: "12px 24px",
    backgroundColor: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s ease"
  },
  
  updateButton: {
    padding: "12px 24px",
    backgroundColor: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s ease"
  },
  
  cancelButton: {
    padding: "12px 24px",
    backgroundColor: "#94a3b8",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s ease"
  },
  
  productsSection: {
    backgroundColor: "white",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    border: "1px solid #e2e8f0"
  },
  
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px"
  },
  
  sectionTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#334155"
  },
  
  loadingText: {
    color: "#3b82f6",
    fontSize: "14px"
  },
  
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#94a3b8"
  },
  
  emptyIcon: {
    fontSize: "64px",
    marginBottom: "16px"
  },
  
  emptyTitle: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "8px",
    color: "#64748b"
  },
  
  emptyText: {
    fontSize: "16px",
    color: "#94a3b8"
  },
  
  productsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "24px"
  },
  
  productCard: {
    backgroundColor: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 2px 12px rgba(0, 0, 0, 0.06)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    border: "1px solid #f1f5f9"
  },
  
  productImageContainer: {
    position: "relative",
    height: "200px",
    backgroundColor: "#f8fafc"
  },
  
  productImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },
  
  noImage: {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#cbd5e1",
    backgroundColor: "#f1f5f9"
  },
  
  noImageText: {
    marginTop: "8px",
    fontSize: "14px"
  },
  
  imageOverlay: {
    position: "absolute",
    top: "12px",
    right: "12px",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600"
  },
  
  inStock: {
    backgroundColor: "#10b981",
    color: "white"
  },
  
  outOfStock: {
    backgroundColor: "#ef4444",
    color: "white"
  },
  
  productInfo: {
    padding: "20px"
  },
  
  productHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "12px"
  },
  
  productName: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1e293b",
    margin: 0,
    flex: 1
  },
  
  productPrice: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#3b82f6"
  },
  
  productMeta: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "20px"
  },
  
  productCategory: {
    fontSize: "14px",
    color: "#64748b",
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },
  
  productFarmer: {
    fontSize: "14px",
    color: "#64748b",
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },
  
  productActions: {
    display: "flex",
    gap: "12px"
  },
  
  editButton: {
    flex: 1,
    padding: "10px 16px",
    backgroundColor: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "14px",
    transition: "background-color 0.3s ease"
  },
  
  deleteButton: {
    flex: 1,
    padding: "10px 16px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "14px",
    transition: "background-color 0.3s ease"
  }
};