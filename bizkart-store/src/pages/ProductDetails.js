import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import Header from "../components/Header";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const navigate = useNavigate();

  // Mock images for demo (in real app, these would come from API)
  const productImages = [
    "https://images.unsplash.com/photo-1540420773420-3366772f4999",
    "https://images.unsplash.com/photo-1518834103329-0d8b7b40d46a",
    "https://images.unsplash.com/photo-1577234286642-fc512a5f8f11",
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136"
  ];

  useEffect(() => {
    API.get("/product/all").then(res => {
      const found = res.data.find(p => p._id === id);
      setProduct(found);
    });
  }, [id]);

  if (!product) {
    return (
      <div style={styles.loadingContainer}>
        <Header />
        <div style={styles.loading}>Loading product details...</div>
      </div>
    );
  }

  const discount = Math.floor(Math.random() * 30) + 10;
  const discountedPrice = Math.round(product.price * (1 - discount / 100));
  const savings = product.price - discountedPrice;

  // Calculate delivery date (2-3 days from now)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + Math.floor(Math.random() * 2) + 2);
  const formattedDate = deliveryDate.toLocaleDateString('en-IN', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long' 
  });

  const features = [
    "100% Fresh & Organic",
    "Direct from Local Farms",
    "No Pesticides Used",
    "Rich in Nutrients & Vitamins",
    "Daily Morning Harvest",
    "Eco-friendly Packaging"
  ];

  const ratings = [
    { stars: 5, percentage: 75 },
    { stars: 4, percentage: 18 },
    { stars: 3, percentage: 5 },
    { stars: 2, percentage: 1 },
    { stars: 1, percentage: 1 }
  ];

  const faqs = [
    {
      q: "How fresh are these vegetables?",
      a: "All vegetables are harvested daily in the morning and delivered within 24 hours to ensure maximum freshness."
    },
    {
      q: "What is the shelf life?",
      a: "Leafy greens: 3-4 days refrigerated. Root vegetables: 7-10 days. Tomatoes & onions: 10-15 days."
    },
    {
      q: "Can I change my delivery schedule?",
      a: "Yes, you can modify your delivery schedule anytime through your account settings."
    },
    {
      q: "Do you offer replacement for damaged items?",
      a: "Absolutely! We offer 100% replacement within 24 hours of delivery if you're not satisfied."
    }
  ];

  return (
    <div style={styles.container}>
      <Header />
      
      {/* Breadcrumb */}
      <div style={styles.breadcrumb}>
        <span style={styles.breadcrumbLink} onClick={() => navigate("/")}>Home</span>
        <span> › </span>
        <span style={styles.breadcrumbLink} onClick={() => navigate("/category/vegetables")}>Vegetables</span>
        <span> › </span>
        <span style={styles.breadcrumbCurrent}>{product.name}</span>
      </div>

      <div style={styles.mainContainer}>
        {/* Left Section - Images */}
        <div style={styles.imageSection}>
          <div style={styles.thumbnailContainer}>
            {productImages.map((img, index) => (
              <div 
                key={index}
                style={{
                  ...styles.thumbnail,
                  border: selectedImage === index ? "2px solid #059669" : "1px solid #e5e7eb"
                }}
                onClick={() => setSelectedImage(index)}
              >
                <img 
                  src={`${img}?w=100&h=100&fit=crop&auto=format`}
                  alt={`${product.name} view ${index + 1}`}
                  style={styles.thumbnailImg}
                />
              </div>
            ))}
          </div>
          
          <div style={styles.mainImageContainer}>
            <div style={styles.badgeContainer}>
              <span style={styles.discountBadge}>{discount}% OFF</span>
              <span style={styles.trendingBadge}>🔥 TRENDING</span>
            </div>
            <img
              src={`${productImages[selectedImage]}?w=600&h=500&fit=crop&auto=format`}
              alt={product.name}
              style={styles.mainImage}
            />
          </div>
        </div>

        {/* Middle Section - Product Info */}
        <div style={styles.productInfo}>
          <h1 style={styles.productTitle}>{product.name}</h1>
          
          <div style={styles.ratingContainer}>
            <div style={styles.ratingBox}>
              <span style={styles.rating}>4.2 ★</span>
              <span style={styles.ratingCount}>2,458 Ratings</span>
            </div>
            <div style={styles.divider}>|</div>
            <div style={styles.reviewBox}>
              <span style={styles.reviewCount}>1,028 Reviews</span>
            </div>
          </div>

          <div style={styles.priceContainer}>
            <span style={styles.currentPrice}>₹{discountedPrice}</span>
            <span style={styles.originalPrice}>₹{product.price}</span>
            <span style={styles.discountPercent}>{discount}% off</span>
          </div>

          <div style={styles.savings}>
            <span style={styles.savingsText}>You Save: ₹{savings}</span>
            <span style={styles.inclusiveText}>Inclusive of all taxes</span>
          </div>

          <div style={styles.deliveryInfo}>
            <span style={styles.deliveryIcon}>🚚</span>
            <div>
              <span style={styles.deliveryTitle}>Free delivery</span>
              <span style={styles.deliveryDate}> by {formattedDate}</span>
            </div>
          </div>

          <div style={styles.stockInfo}>
            <span style={styles.inStock}>✅ In Stock</span>
            <span style={styles.stockCount}> • {product.stock || 100}+ units available</span>
          </div>

          <div style={styles.quantityContainer}>
            <span style={styles.quantityLabel}>Quantity:</span>
            <div style={styles.quantitySelector}>
              <button 
                style={styles.quantityBtn}
                onClick={() => quantity > 1 && setQuantity(quantity - 1)}
              >
                −
              </button>
              <span style={styles.quantityValue}>{quantity}</span>
              <button 
                style={styles.quantityBtn}
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            <span style={styles.unitInfo}>(500g per unit)</span>
          </div>

          <div style={styles.buttonContainer}>
            <button 
              style={styles.addToCartBtn}
              onClick={() => {
                const productWithQuantity = { ...product, quantity };
                addToCart(productWithQuantity);
              }}
            >
              🛒 ADD TO CART
            </button>
            {/* <button style={styles.buyNowBtn}>
              ⚡ BUY NOW
            </button> */}
            <button style={styles.wishlistBtn}>
              ♡
            </button>
          </div>

          <div style={styles.featuresContainer}>
            <h3 style={styles.sectionTitle}>Key Features</h3>
            <div style={styles.featuresGrid}>
              {features.map((feature, index) => (
                <div key={index} style={styles.featureItem}>
                  <span style={styles.featureIcon}>✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Section - Delivery & Offers */}
        <div style={styles.sidebar}>
          <div style={styles.deliveryCard}>
            <h3 style={styles.sidebarTitle}>Delivery Options</h3>
            <div style={styles.deliveryOption}>
              <input type="radio" id="standard" name="delivery" defaultChecked />
              <label htmlFor="standard" style={styles.deliveryLabel}>
                <div>
                  <span style={styles.deliveryType}>Standard Delivery</span>
                  <span style={styles.deliveryPrice}>FREE</span>
                </div>
                <span style={styles.deliveryTime}>Delivery by {formattedDate}</span>
              </label>
            </div>
            <div style={styles.deliveryOption}>
              <input type="radio" id="express" name="delivery" />
              <label htmlFor="express" style={styles.deliveryLabel}>
                <div>
                  <span style={styles.deliveryType}>Express Delivery</span>
                  <span style={styles.deliveryPrice}>₹49</span>
                </div>
                <span style={styles.deliveryTime}>Tomorrow, 10 AM - 2 PM</span>
              </label>
            </div>
          </div>

          <div style={styles.offersCard}>
            <h3 style={styles.sidebarTitle}>Available Offers</h3>
            <div style={styles.offerItem}>
              <span style={styles.offerIcon}>🎁</span>
              <div>
                <span style={styles.offerTitle}>Bank Offer</span>
                <span style={styles.offerDesc}>10% off on SBI Credit Card</span>
              </div>
            </div>
            <div style={styles.offerItem}>
              <span style={styles.offerIcon}>💰</span>
              <div>
                <span style={styles.offerTitle}>Special Price</span>
                <span style={styles.offerDesc}>Get extra 5% off</span>
              </div>
            </div>
            <div style={styles.offerItem}>
              <span style={styles.offerIcon}>📦</span>
              <div>
                <span style={styles.offerTitle}>Free Delivery</span>
                <span style={styles.offerDesc}>On orders above ₹299</span>
              </div>
            </div>
          </div>

          <div style={styles.sellerCard}>
            <h3 style={styles.sidebarTitle}>Seller Information</h3>
            <div style={styles.sellerInfo}>
              <span style={styles.sellerName}>Fresh Farms Direct</span>
              <span style={styles.sellerRating}>4.8/5 ★ (2.4k ratings)</span>
            </div>
            <div style={styles.sellerFeatures}>
              <span style={styles.sellerFeature}>✔ 7 Day Return Policy</span>
              <span style={styles.sellerFeature}>✔ GST Invoice Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Sections */}
      <div style={styles.detailsContainer}>
        {/* Product Description */}
        <div style={styles.descriptionSection}>
          <h2 style={styles.sectionHeader}>Product Description</h2>
          <div style={styles.descriptionContent}>
            <p style={styles.descriptionText}>
              These fresh {product.name.toLowerCase()} are carefully selected from our partner farms, 
              ensuring they reach your kitchen with maximum nutritional value. Grown using 
              sustainable farming practices without any harmful pesticides or chemicals.
            </p>
            <div style={styles.descriptionPoints}>
              <h3>Benefits:</h3>
              <ul style={styles.benefitsList}>
                <li>Rich in vitamins and antioxidants</li>
                <li>Helps boost immunity and digestion</li>
                <li>Low in calories, high in fiber</li>
                <li>Perfect for salads, cooking, and juicing</li>
                <li>Supports local farmers and sustainable agriculture</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div style={styles.reviewsSection}>
          <h2 style={styles.sectionHeader}>Customer Reviews</h2>
          <div style={styles.reviewsContainer}>
            <div style={styles.ratingSummary}>
              <div style={styles.overallRating}>
                <span style={styles.overallScore}>4.2</span>
                <span style={styles.overallStars}>★★★★★</span>
                <span style={styles.totalRatings}>2,458 Ratings</span>
              </div>
              <div style={styles.ratingBars}>
                {ratings.map((rating, index) => (
                  <div key={index} style={styles.ratingBar}>
                    <span>{rating.stars}★</span>
                    <div style={styles.barContainer}>
                      <div style={{...styles.barFill, width: `${rating.percentage}%`}}></div>
                    </div>
                    <span>{rating.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div style={styles.reviewList}>
              <div style={styles.reviewCard}>
                <div style={styles.reviewHeader}>
                  <span style={styles.reviewer}>Amit S.</span>
                  <span style={styles.reviewDate}>2 days ago</span>
                </div>
                <div style={styles.reviewStars}>★★★★★</div>
                <p style={styles.reviewText}>
                  "Extremely fresh vegetables! The {product.name} were crisp and perfect. 
                  Delivery was prompt and packaging was eco-friendly. Will order again!"
                </p>
              </div>
              <div style={styles.reviewCard}>
                <div style={styles.reviewHeader}>
                  <span style={styles.reviewer}>Priya M.</span>
                  <span style={styles.reviewDate}>1 week ago</span>
                </div>
                <div style={styles.reviewStars}>★★★★☆</div>
                <p style={styles.reviewText}>
                  "Good quality produce. The vegetables were fresh and lasted well. 
                  The only improvement would be more flexible delivery slots."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div style={styles.faqSection}>
          <h2 style={styles.sectionHeader}>Frequently Asked Questions</h2>
          <div style={styles.faqContainer}>
            {faqs.map((faq, index) => (
              <div key={index} style={styles.faqItem}>
                <h3 style={styles.faqQuestion}>Q: {faq.q}</h3>
                <p style={styles.faqAnswer}>A: {faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <div style={styles.relatedSection}>
          <h2 style={styles.sectionHeader}>Similar Products</h2>
          <div style={styles.relatedGrid}>
            {[1, 2, 3, 4].map((item) => (
              <div key={item} style={styles.relatedCard}>
                <img 
                  src={`https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&h=150&fit=crop&auto=format`}
                  alt="Related vegetable"
                  style={styles.relatedImage}
                />
                <h4 style={styles.relatedTitle}>Organic Spinach</h4>
                <div style={styles.relatedPrice}>
                  <span style={styles.relatedCurrent}>₹45</span>
                  <span style={styles.relatedOriginal}>₹60</span>
                  <span style={styles.relatedDiscount}>25% off</span>
                </div>
              </div>
            ))}
          </div>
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
  loadingContainer: {
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
  },
  loading: {
    textAlign: "center",
    padding: "100px 20px",
    color: "#64748b",
    fontSize: "1.2rem",
  },
  breadcrumb: {
    maxWidth: "1200px",
    margin: "20px auto",
    padding: "0 20px",
    fontSize: "0.9rem",
    color: "#64748b",
  },
  breadcrumbLink: {
    color: "#059669",
    cursor: "pointer",
    "&:hover": {
      textDecoration: "underline",
    },
  },
  breadcrumbCurrent: {
    color: "#1e293b",
    fontWeight: "500",
  },
  mainContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
    display: "grid",
    gridTemplateColumns: "1fr 2fr 1fr",
    gap: "30px",
    alignItems: "start",
  },
  imageSection: {
    display: "flex",
    gap: "20px",
  },
  thumbnailContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  thumbnail: {
    width: "70px",
    height: "70px",
    borderRadius: "8px",
    overflow: "hidden",
    cursor: "pointer",
    backgroundColor: "white",
  },
  thumbnailImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  mainImageContainer: {
    flex: 1,
    position: "relative",
  },
  badgeContainer: {
    position: "absolute",
    top: "10px",
    left: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    zIndex: 2,
  },
  discountBadge: {
    background: "#dc2626",
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "0.8rem",
    fontWeight: "600",
    display: "inline-block",
  },
  trendingBadge: {
    background: "#f59e0b",
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "0.8rem",
    fontWeight: "600",
    display: "inline-block",
  },
  mainImage: {
    width: "100%",
    height: "400px",
    objectFit: "cover",
    borderRadius: "12px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
  },
  productInfo: {
    padding: "20px",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  productTitle: {
    fontSize: "1.8rem",
    fontWeight: "bold",
    color: "#1e293b",
    margin: "0 0 10px 0",
  },
  ratingContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  ratingBox: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },
  rating: {
    background: "#059669",
    color: "white",
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "0.9rem",
    fontWeight: "600",
  },
  ratingCount: {
    color: "#64748b",
    fontSize: "0.9rem",
  },
  divider: {
    color: "#cbd5e1",
  },
  reviewBox: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },
  reviewCount: {
    color: "#059669",
    fontSize: "0.9rem",
    fontWeight: "500",
  },
  priceContainer: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "10px",
  },
  currentPrice: {
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#1e293b",
  },
  originalPrice: {
    fontSize: "1.2rem",
    color: "#94a3b8",
    textDecoration: "line-through",
  },
  discountPercent: {
    color: "#dc2626",
    fontSize: "1.1rem",
    fontWeight: "600",
  },
  savings: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px",
  },
  savingsText: {
    color: "#059669",
    fontSize: "1rem",
    fontWeight: "600",
  },
  inclusiveText: {
    color: "#64748b",
    fontSize: "0.9rem",
  },
  deliveryInfo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "15px",
    backgroundColor: "#f0fdf4",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  deliveryIcon: {
    fontSize: "1.5rem",
  },
  deliveryTitle: {
    fontWeight: "600",
    color: "#059669",
  },
  deliveryDate: {
    color: "#1e293b",
    marginLeft: "5px",
  },
  stockInfo: {
    marginBottom: "25px",
  },
  inStock: {
    color: "#059669",
    fontWeight: "600",
  },
  stockCount: {
    color: "#64748b",
  },
  quantityContainer: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "25px",
  },
  quantityLabel: {
    fontWeight: "600",
    color: "#1e293b",
  },
  quantitySelector: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    overflow: "hidden",
  },
  quantityBtn: {
    width: "40px",
    height: "40px",
    background: "white",
    border: "none",
    fontSize: "1.2rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "&:hover": {
      background: "#f1f5f9",
    },
  },
  quantityValue: {
    width: "40px",
    textAlign: "center",
    fontWeight: "600",
  },
  unitInfo: {
    color: "#64748b",
    fontSize: "0.9rem",
  },
  buttonContainer: {
    display: "flex",
    gap: "15px",
    marginBottom: "30px",
  },
  addToCartBtn: {
    flex: 2,
    background: "#059669",
    color: "white",
    border: "none",
    padding: "15px",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    "&:hover": {
      background: "#047857",
    },
  },
  buyNowBtn: {
    flex: 1,
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "15px",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    "&:hover": {
      background: "#d97706",
    },
  },
  wishlistBtn: {
    width: "60px",
    background: "white",
    border: "1px solid #cbd5e1",
    padding: "15px",
    borderRadius: "8px",
    fontSize: "1.2rem",
    cursor: "pointer",
    "&:hover": {
      background: "#f1f5f9",
    },
  },
  featuresContainer: {
    marginTop: "30px",
  },
  sectionTitle: {
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "15px",
  },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#059669",
  },
  featureIcon: {
    fontWeight: "bold",
  },
  sidebar: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  deliveryCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  sidebarTitle: {
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "15px",
  },
  deliveryOption: {
    marginBottom: "15px",
  },
  deliveryLabel: {
    display: "flex",
    flexDirection: "column",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    cursor: "pointer",
    "&:hover": {
      borderColor: "#059669",
    },
  },
  deliveryType: {
    fontWeight: "600",
    color: "#1e293b",
  },
  deliveryPrice: {
    float: "right",
    color: "#059669",
    fontWeight: "600",
  },
  deliveryTime: {
    color: "#64748b",
    fontSize: "0.9rem",
    marginTop: "5px",
  },
  offersCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  offerItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 0",
    borderBottom: "1px solid #f1f5f9",
    "&:last-child": {
      borderBottom: "none",
    },
  },
  offerIcon: {
    fontSize: "1.2rem",
  },
  offerTitle: {
    display: "block",
    fontWeight: "600",
    color: "#1e293b",
  },
  offerDesc: {
    display: "block",
    color: "#64748b",
    fontSize: "0.9rem",
  },
  sellerCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  sellerInfo: {
    marginBottom: "10px",
  },
  sellerName: {
    display: "block",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "5px",
  },
  sellerRating: {
    color: "#64748b",
    fontSize: "0.9rem",
  },
  sellerFeatures: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  sellerFeature: {
    color: "#059669",
    fontSize: "0.9rem",
  },
  detailsContainer: {
    maxWidth: "1200px",
    margin: "40px auto",
    padding: "0 20px",
  },
  descriptionSection: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    marginBottom: "30px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  sectionHeader: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: "20px",
  },
  descriptionContent: {
    lineHeight: 1.6,
  },
  descriptionText: {
    color: "#475569",
    marginBottom: "20px",
    fontSize: "1.1rem",
  },
  descriptionPoints: {
    marginTop: "20px",
  },
  benefitsList: {
    color: "#475569",
    paddingLeft: "20px",
    lineHeight: 1.8,
  },
  reviewsSection: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    marginBottom: "30px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  reviewsContainer: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    gap: "40px",
  },
  ratingSummary: {
    paddingRight: "20px",
    borderRight: "1px solid #e5e7eb",
  },
  overallRating: {
    textAlign: "center",
    marginBottom: "30px",
  },
  overallScore: {
    display: "block",
    fontSize: "3rem",
    fontWeight: "bold",
    color: "#1e293b",
  },
  overallStars: {
    display: "block",
    fontSize: "1.2rem",
    color: "#f59e0b",
    margin: "10px 0",
  },
  totalRatings: {
    color: "#64748b",
  },
  ratingBars: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  ratingBar: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  barContainer: {
    flex: 1,
    height: "8px",
    backgroundColor: "#e5e7eb",
    borderRadius: "4px",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    backgroundColor: "#f59e0b",
  },
  reviewList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  reviewCard: {
    padding: "20px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
  },
  reviewHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  reviewer: {
    fontWeight: "600",
    color: "#1e293b",
  },
  reviewDate: {
    color: "#64748b",
    fontSize: "0.9rem",
  },
  reviewStars: {
    color: "#f59e0b",
    marginBottom: "10px",
  },
  reviewText: {
    color: "#475569",
    lineHeight: 1.6,
  },
  faqSection: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    marginBottom: "30px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  faqContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  faqItem: {
    padding: "20px",
    backgroundColor: "#f8fafc",
    borderRadius: "8px",
  },
  faqQuestion: {
    color: "#1e293b",
    marginBottom: "10px",
  },
  faqAnswer: {
    color: "#475569",
    lineHeight: 1.6,
  },
  relatedSection: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  relatedGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },
  relatedCard: {
    padding: "15px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
    },
  },
  relatedImage: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  relatedTitle: {
    fontSize: "1rem",
    fontWeight: "600",
    color: "#1e293b",
    margin: "10px 0",
  },
  relatedPrice: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  relatedCurrent: {
    fontWeight: "bold",
    color: "#1e293b",
  },
  relatedOriginal: {
    color: "#94a3b8",
    textDecoration: "line-through",
    fontSize: "0.9rem",
  },
  relatedDiscount: {
    color: "#dc2626",
    fontSize: "0.9rem",
    fontWeight: "600",
  },
};