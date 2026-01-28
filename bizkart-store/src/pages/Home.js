import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { CartContext } from "../context/CartContext";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const categories = [
    { id: 1, name: "Leafy Greens", icon: "🥬", count: 24 },
    { id: 2, name: "Root Vegetables", icon: "🥔", count: 18 },
    { id: 3, name: "Fruits Vegetables", icon: "🍅", count: 32 },
    { id: 4, name: "Organic", icon: "🌱", count: 15 },
    { id: 5, name: "Exotic", icon: "🌶️", count: 12 },
    { id: 6, name: "Herbs", icon: "🌿", count: 8 },
  ];

  const deals = [
    { id: 1, title: "Monsoon Special", discount: "30% OFF", desc: "On all leafy vegetables", color: "#10b981" },
    { id: 2, title: "Farmer's Choice", discount: "BUY 1 GET 1", desc: "Select organic products", color: "#f59e0b" },
    { id: 3, title: "Weekend Sale", discount: "FLAT ₹100 OFF", desc: "Above ₹499 cart value", color: "#ef4444" },
    { id: 4, title: "First Order", discount: "₹50 CASHBACK", desc: "Use code: FRESH50", color: "#3b82f6" },
  ];

  const features = [
    { icon: "🚚", title: "Free Delivery", desc: "Above ₹299" },
    { icon: "⏱️", title: "90 Min Delivery", desc: "In selected cities" },
    { icon: "🛡️", title: "Quality Check", desc: "100% fresh guarantee" },
    { icon: "🌿", title: "Farm Fresh", desc: "Direct from farms" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await API.get("/product/all");
        setProducts(res.data);
        // Simulate featured products (first 4)
        setFeaturedProducts(res.data.slice(0, 4));
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const ProductCard = ({ product }) => (
    <div style={styles.productCard}>
      <div style={styles.badgeContainer}>
        {product.discount && (
          <span style={styles.discountBadge}>{product.discount}% OFF</span>
        )}
        <span style={styles.ratingBadge}>
          ⭐ 4.2
        </span>
      </div>
      
      <div 
        style={styles.imageContainer}
        onClick={() => navigate(`/product/${product._id}`)}
      >
        <img
          src={
            product.image 
              ? `http://localhost:5000/uploads/${product.image}` 
              : "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=200&fit=crop"
          }
          alt={product.name}
          style={styles.productImage}
        />
        <button 
          style={styles.wishlistBtn}
          onClick={(e) => {
            e.stopPropagation();
            // Add to wishlist functionality
          }}
        >
          ♡
        </button>
      </div>

      <div style={styles.productInfo}>
        <h4 style={styles.productName}>{product.name}</h4>
        <p style={styles.productDesc}>Fresh from local farms • 500g</p>
        
        <div style={styles.priceContainer}>
          <span style={styles.currentPrice}>₹{product.price}</span>
          {product.originalPrice && (
            <span style={styles.originalPrice}>₹{product.originalPrice}</span>
          )}
          <span style={styles.discountText}>
            {product.discount ? `Save ₹${Math.round(product.originalPrice * product.discount / 100)}` : ''}
          </span>
        </div>

        <div style={styles.deliveryInfo}>
          🚚
          <span style={styles.deliveryText}>Free delivery</span>
        </div>

        <button 
          style={styles.addToCartBtn}
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <Header />
      
      {/* Hero Banner */}
      <div style={styles.heroBanner}>
        <div style={styles.heroContent}>
          <div style={styles.heroText}>
            <h1 style={styles.heroTitle}>
              Fresh Vegetables & Fruits
              <span style={styles.highlight}> Delivered Daily</span>
            </h1>
            <p style={styles.heroSubtitle}>
              Farm-fresh produce straight to your doorstep. 100% organic, pesticide-free vegetables with 90-minute delivery.
            </p>
            <button style={styles.shopNowBtn}>
              Shop Now →
            </button>
          </div>
          <div style={styles.heroImage}>
            <img 
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w-600&h-400&fit=crop" 
              alt="Fresh Vegetables"
              style={styles.heroImg}
            />
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={styles.features}>
        {features.map((feature, index) => (
          <div key={index} style={styles.featureItem}>
            <div style={styles.featureIcon}>
              <span style={styles.featureIconText}>{feature.icon}</span>
            </div>
            <div>
              <h4 style={styles.featureTitle}>{feature.title}</h4>
              <p style={styles.featureDesc}>{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Shop By Category</h2>
          <button style={styles.viewAllBtn}>View All →</button>
        </div>
        <div style={styles.categories}>
          {categories.map(cat => (
            <div 
              key={cat.id} 
              style={styles.categoryCard}
              onClick={() => navigate(`/category/${cat.id}`)}
            >
              <span style={styles.categoryIcon}>{cat.icon}</span>
              <h4 style={styles.categoryName}>{cat.name}</h4>
              <p style={styles.categoryCount}>{cat.count} items</p>
            </div>
          ))}
        </div>
      </div>

      {/* Flash Deals */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <div style={styles.dealsHeader}>
            <span style={styles.flashIcon}>⚡</span>
            <h2 style={styles.sectionTitle}>Flash Deals</h2>
            <div style={styles.timer}>
              ⏰ Ends in 02:45:33
            </div>
          </div>
          <button style={styles.viewAllBtn}>See All Deals →</button>
        </div>
        <div style={styles.dealsContainer}>
          {deals.map(deal => (
            <div key={deal.id} style={{...styles.dealCard, background: deal.color}}>
              <div style={styles.dealContent}>
                <h3 style={styles.dealTitle}>{deal.title}</h3>
                <div style={styles.dealDiscount}>{deal.discount}</div>
                <p style={styles.dealDesc}>{deal.desc}</p>
              </div>
              <span style={styles.dealIcon}>🏷️</span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Featured Products</h2>
          <button style={styles.viewAllBtn}>View All →</button>
        </div>
        {loading ? (
          <div style={styles.loading}>Loading...</div>
        ) : (
          <div style={styles.productsGrid}>
            {featuredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* All Products */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <span style={styles.trendingIcon}>📈</span>
          <h2 style={styles.sectionTitle}>Fresh Arrivals</h2>
        </div>
        {loading ? (
          <div style={styles.loading}>Loading products...</div>
        ) : (
          <div style={styles.productsGrid}>
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Newsletter */}
      <div style={styles.newsletter}>
        <h2 style={styles.newsletterTitle}>Get Fresh Updates!</h2>
        <p style={styles.newsletterText}>Subscribe to get special offers, free giveaways, and seasonal deals.</p>
        <div style={styles.newsletterForm}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            style={styles.newsletterInput}
          />
          <button style={styles.newsletterBtn}>Subscribe</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
  },
  heroBanner: {
    background: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
    padding: "40px 20px",
    color: "white",
  },
  heroContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "40px",
  },
  heroText: {
    flex: 1,
    minWidth: "300px",
  },
  heroTitle: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "16px",
    lineHeight: 1.2,
  },
  highlight: {
    color: "#fef3c7",
    display: "block",
  },
  heroSubtitle: {
    fontSize: "1.1rem",
    opacity: 0.9,
    marginBottom: "32px",
    maxWidth: "500px",
  },
  shopNowBtn: {
    background: "white",
    color: "#059669",
    border: "none",
    padding: "12px 32px",
    borderRadius: "8px",
    fontWeight: "bold",
    fontSize: "1rem",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  },
  heroImage: {
    flex: 1,
    minWidth: "300px",
  },
  heroImg: {
    width: "100%",
    borderRadius: "12px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
  },
  features: {
    maxWidth: "1200px",
    margin: "40px auto",
    padding: "0 20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  featureItem: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
  },
  featureIcon: {
    background: "#f0fdf4",
    padding: "12px",
    borderRadius: "8px",
    color: "#059669",
    fontSize: "1.5rem",
  },
  featureIconText: {
    fontSize: "1.5rem",
  },
  featureTitle: {
    margin: 0,
    fontSize: "1rem",
    fontWeight: "600",
  },
  featureDesc: {
    margin: "4px 0 0 0",
    fontSize: "0.9rem",
    color: "#64748b",
  },
  section: {
    maxWidth: "1200px",
    margin: "40px auto",
    padding: "0 20px",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },
  dealsHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  flashIcon: {
    fontSize: "1.5rem",
  },
  trendingIcon: {
    fontSize: "1.5rem",
    marginRight: "8px",
  },
  sectionTitle: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#1e293b",
    margin: 0,
  },
  timer: {
    background: "#fee2e2",
    color: "#dc2626",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "0.9rem",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  viewAllBtn: {
    background: "transparent",
    border: "none",
    color: "#059669",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
  categories: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "16px",
  },
  categoryCard: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
    },
  },
  categoryIcon: {
    fontSize: "2rem",
    display: "block",
    marginBottom: "12px",
  },
  categoryName: {
    margin: "8px 0 4px 0",
    fontSize: "1rem",
    fontWeight: "600",
  },
  categoryCount: {
    margin: 0,
    color: "#64748b",
    fontSize: "0.9rem",
  },
  dealsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  dealCard: {
    padding: "24px",
    borderRadius: "12px",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  dealContent: {
    zIndex: 2,
  },
  dealTitle: {
    margin: "0 0 8px 0",
    fontSize: "1.1rem",
  },
  dealDiscount: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "8px",
  },
  dealDesc: {
    margin: 0,
    opacity: 0.9,
    fontSize: "0.9rem",
  },
  dealIcon: {
    fontSize: "3rem",
    opacity: 0.2,
    position: "absolute",
    right: "20px",
    bottom: "20px",
  },
  productsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "24px",
  },
  productCard: {
    background: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
    transition: "all 0.3s ease",
    position: "relative",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
    },
  },
  badgeContainer: {
    position: "absolute",
    top: "12px",
    left: "12px",
    right: "12px",
    display: "flex",
    justifyContent: "space-between",
    zIndex: 2,
  },
  discountBadge: {
    background: "#dc2626",
    color: "white",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "0.8rem",
    fontWeight: "600",
  },
  ratingBadge: {
    background: "white",
    color: "#1f2937",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "0.8rem",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  imageContainer: {
    position: "relative",
    cursor: "pointer",
  },
  productImage: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  wishlistBtn: {
    position: "absolute",
    top: "12px",
    right: "12px",
    background: "white",
    border: "none",
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontSize: "1.2rem",
  },
  productInfo: {
    padding: "16px",
  },
  productName: {
    margin: "0 0 4px 0",
    fontSize: "1rem",
    fontWeight: "600",
    color: "#1e293b",
  },
  productDesc: {
    margin: "0 0 12px 0",
    fontSize: "0.9rem",
    color: "#64748b",
  },
  priceContainer: {
    marginBottom: "12px",
  },
  currentPrice: {
    fontSize: "1.25rem",
    fontWeight: "bold",
    color: "#1e293b",
    marginRight: "8px",
  },
  originalPrice: {
    fontSize: "0.9rem",
    color: "#94a3b8",
    textDecoration: "line-through",
    marginRight: "8px",
  },
  discountText: {
    fontSize: "0.8rem",
    color: "#dc2626",
    fontWeight: "600",
  },
  deliveryInfo: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginBottom: "16px",
    color: "#059669",
    fontSize: "0.9rem",
  },
  deliveryText: {
    color: "#059669",
  },
  addToCartBtn: {
    width: "100%",
    background: "#059669",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    "&:hover": {
      background: "#047857",
    },
  },
  newsletter: {
    background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
    color: "white",
    padding: "60px 20px",
    textAlign: "center",
    marginTop: "60px",
  },
  newsletterTitle: {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "16px",
  },
  newsletterText: {
    fontSize: "1.1rem",
    opacity: 0.9,
    maxWidth: "600px",
    margin: "0 auto 32px auto",
  },
  newsletterForm: {
    maxWidth: "500px",
    margin: "0 auto",
    display: "flex",
    gap: "12px",
  },
  newsletterInput: {
    flex: 1,
    padding: "12px 20px",
    borderRadius: "8px",
    border: "none",
    fontSize: "1rem",
  },
  newsletterBtn: {
    background: "#10b981",
    color: "white",
    border: "none",
    padding: "12px 32px",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "1rem",
  },
  loading: {
    textAlign: "center",
    padding: "40px",
    color: "#64748b",
  },
};