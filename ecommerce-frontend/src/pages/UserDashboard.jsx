import { useEffect, useState } from "react";
import Navbar from "../components/NavBar.jsx";

/* --------------------------- PRODUCT DETAILS MODAL -------------------------- */
const ProductDetailsModal = ({ product, isOpen, onClose, onAddToCart, adding }) => {
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);

  if (!isOpen || !product) return null;

  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    animation: "fadeIn 0.3s ease",
    padding: "20px",
  };

  const modalStyle = {
    backgroundColor: "white",
    borderRadius: "24px",
    maxWidth: "900px",
    width: "100%",
    maxHeight: "90vh",
    overflow: "auto",
    position: "relative",
    animation: "slideUp 0.3s ease",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
  };

  const closeButtonStyle = {
    position: "absolute",
    top: "20px",
    right: "20px",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    border: "none",
    background: "rgba(255, 255, 255, 0.9)",
    color: "#475569",
    fontSize: "24px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s",
    zIndex: 10,
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
  };

  const contentStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "40px",
    padding: "40px",
  };

  const imageContainerStyle = {
    width: "100%",
    height: "400px",
    backgroundColor: "#f8fafc",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
  };

  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  const detailsStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  };

  const titleStyle = {
    fontSize: "32px",
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: "8px",
    lineHeight: "1.2",
  };

  const priceStyle = {
    fontSize: "40px",
    fontWeight: "800",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "16px",
  };

  const badgeContainerStyle = {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "16px",
  };

  const badgeStyle = {
    padding: "8px 16px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
    backgroundColor: "#e0e7ff",
    color: "#4338ca",
  };

  const stockBadgeStyle = {
    padding: "8px 16px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
    backgroundColor: product.stock > 0 ? "#d1fae5" : "#fee2e2",
    color: product.stock > 0 ? "#065f46" : "#991b1b",
  };

  const sectionStyle = {
    borderTop: "1px solid #e2e8f0",
    paddingTop: "20px",
  };

  const sectionTitleStyle = {
    fontSize: "16px",
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: "12px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

  const descriptionStyle = {
    fontSize: "15px",
    lineHeight: "1.7",
    color: "#475569",
    whiteSpace: "pre-line",
  };

  const infoRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #f1f5f9",
  };

  const labelStyle = {
    fontSize: "14px",
    fontWeight: "600",
    color: "#64748b",
  };

  const valueStyle = {
    fontSize: "14px",
    fontWeight: "600",
    color: "#0f172a",
  };

  const quantityControlStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "24px",
  };

  const quantityButtonsStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0",
    border: "2px solid #e2e8f0",
    borderRadius: "12px",
    overflow: "hidden",
  };

  const quantityButtonStyle = {
    width: "48px",
    height: "48px",
    border: "none",
    background: "#f8fafc",
    color: "#475569",
    fontSize: "20px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.2s",
  };

  const quantityDisplayStyle = {
    width: "60px",
    height: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: "700",
    color: "#0f172a",
    borderLeft: "2px solid #e2e8f0",
    borderRight: "2px solid #e2e8f0",
    background: "white",
  };

  const addButtonStyle = {
    flex: "1",
    padding: "16px 32px",
    borderRadius: "12px",
    border: "none",
    fontWeight: "700",
    fontSize: "16px",
    cursor: product.stock === 0 || adding ? "not-allowed" : "pointer",
    background: product.stock === 0 
      ? "#e2e8f0" 
      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: product.stock === 0 
      ? "none" 
      : "0 8px 16px rgba(102, 126, 234, 0.3)",
    opacity: adding ? 0.7 : 1,
  };

  const ratingStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    color: "#64748b",
  };

  // Store card styles
  const storeCardStyle = {
    background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
    borderRadius: "16px",
    padding: "20px",
    display: "flex",
    gap: "16px",
    alignItems: "flex-start",
    border: "2px solid #fbbf24",
    boxShadow: "0 4px 12px rgba(251, 191, 36, 0.2)",
  };

  const storeAvatarStyle = {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "3px solid white",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    flexShrink: 0,
  };

  const storeAvatarPlaceholderStyle = {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    fontWeight: "700",
    color: "white",
    border: "3px solid white",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    flexShrink: 0,
  };

  const storeInfoStyle = {
    flex: 1,
    minWidth: 0,
  };

  const storeNameStyle = {
    fontSize: "18px",
    fontWeight: "700",
    color: "#78350f",
    marginBottom: "4px",
  };

  const storeDetailStyle = {
    fontSize: "13px",
    color: "#92400e",
    marginBottom: "3px",
    lineHeight: "1.5",
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (max-width: 768px) {
          .modal-content {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
      <div style={overlayStyle} onClick={onClose}>
        <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
          <button 
            style={closeButtonStyle}
            onClick={onClose}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#ef4444";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.9)";
              e.currentTarget.style.color = "#475569";
            }}
          >
            ✕
          </button>
          
          <div style={contentStyle} className="modal-content">
            {/* Left Column - Image */}
            <div>
              <div style={imageContainerStyle}>
                {!imageError && product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    style={imageStyle}
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div style={{ fontSize: "80px", opacity: 0.3 }}>📦</div>
                )}
              </div>
            </div>

            {/* Right Column - Details */}
            <div style={detailsStyle}>
              <div>
                <h2 style={titleStyle}>{product.title}</h2>
                <div style={priceStyle}>${product.price}</div>
                
                <div style={badgeContainerStyle}>
                  <span style={stockBadgeStyle}>
                    {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </span>
                  {product.category && <span style={badgeStyle}>📁 {product.category}</span>}
                  {product.brand && <span style={badgeStyle}>🏷️ {product.brand}</span>}
                  {product.color && <span style={badgeStyle}>🎨 {product.color}</span>}
                  {product.size && <span style={badgeStyle}>📏 {product.size}</span>}
                </div>

                {product.rating !== undefined && (
                  <div style={ratingStyle}>
                    <span>⭐ {product.rating > 0 ? product.rating.toFixed(1) : 'No ratings yet'}</span>
                    {product.reviews && <span>({product.reviews.length} reviews)</span>}
                  </div>
                )}
              </div>

              <div style={sectionStyle}>
                <h3 style={sectionTitleStyle}>
                  <span>📝</span>
                  Description
                </h3>
                <p style={descriptionStyle}>{product.description}</p>
              </div>

              {/* Store Information Section */}
              {product.store && (
                <div style={sectionStyle}>
                  <h3 style={sectionTitleStyle}>
                    <span>🏪</span>
                    Sold By
                  </h3>
                  <div style={storeCardStyle}>
                    {product.store.sellerAvatar ? (
                      <img
                        src={product.store.sellerAvatar}
                        alt={product.store.storeName || product.store.sellerName}
                        style={storeAvatarStyle}
                      />
                    ) : (
                      <div style={storeAvatarPlaceholderStyle}>
                        {(product.store.storeName || product.store.sellerName || "S").charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div style={storeInfoStyle}>
                      <div style={storeNameStyle}>
                        {product.store.storeName || product.store.sellerName}
                      </div>
                      {product.store.storeDescription && (
                        <div style={storeDetailStyle}>
                          {product.store.storeDescription}
                        </div>
                      )}
                      {product.store.sellerEmail && (
                        <div style={storeDetailStyle}>
                          📧 {product.store.sellerEmail}
                        </div>
                      )}
                      {product.store.storeAddress && (
                        <div style={storeDetailStyle}>
                          📍 {product.store.storeAddress}
                          {product.store.storeCity && `, ${product.store.storeCity}`}
                          {product.store.storeState && `, ${product.store.storeState}`}
                          {product.store.storeZipCode && ` ${product.store.storeZipCode}`}
                          {product.store.storeCountry && `, ${product.store.storeCountry}`}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div style={sectionStyle}>
                <h3 style={sectionTitleStyle}>
                  <span>ℹ️</span>
                  Product Information
                </h3>
                {product.createdAt && (
                  <div style={infoRowStyle}>
                    <span style={labelStyle}>Listed on</span>
                    <span style={valueStyle}>{formatDate(product.createdAt)}</span>
                  </div>
                )}
                {product.updatedAt && product.updatedAt !== product.createdAt && (
                  <div style={infoRowStyle}>
                    <span style={labelStyle}>Last updated</span>
                    <span style={valueStyle}>{formatDate(product.updatedAt)}</span>
                  </div>
                )}
              </div>

              {product.stock > 0 && (
                <div style={quantityControlStyle}>
                  <div style={quantityButtonsStyle}>
                    <button
                      style={quantityButtonStyle}
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#667eea";
                        e.currentTarget.style.color = "white";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#f8fafc";
                        e.currentTarget.style.color = "#475569";
                      }}
                    >
                      −
                    </button>
                    <div style={quantityDisplayStyle}>{quantity}</div>
                    <button
                      style={quantityButtonStyle}
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#667eea";
                        e.currentTarget.style.color = "white";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#f8fafc";
                        e.currentTarget.style.color = "#475569";
                      }}
                    >
                      +
                    </button>
                  </div>
                  <button
                    style={addButtonStyle}
                    disabled={product.stock === 0 || adding}
                    onClick={() => onAddToCart(product.productId, quantity)}
                    onMouseEnter={(e) => {
                      if (product.stock > 0 && !adding) {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 12px 24px rgba(102, 126, 234, 0.4)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = product.stock === 0 
                        ? "none" 
                        : "0 8px 16px rgba(102, 126, 234, 0.3)";
                    }}
                  >
                    {adding ? "Adding to Cart..." : "Add to Cart"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

/* --------------------------- PRODUCT CARD -------------------------- */
const ProductCard = ({ product, onAddToCart, adding, onViewDetails }) => {
  const [imageError, setImageError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const storeName = product.store?.storeName || product.store?.sellerName;

  const styles = {
    card: {
      backgroundColor: "white",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: isHovered 
        ? "0 20px 40px rgba(0, 0, 0, 0.15)" 
        : "0 8px 24px rgba(0, 0, 0, 0.08)",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      transform: isHovered ? "translateY(-8px)" : "translateY(0)",
      border: "1px solid #e2e8f0",
      cursor: "pointer",
    },
    imageContainer: {
      width: "100%",
      height: "280px",
      backgroundColor: "#f8fafc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.3s ease",
      transform: isHovered ? "scale(1.05)" : "scale(1)",
    },
    placeholder: {
      fontSize: "64px",
      opacity: 0.3,
    },
    stockBadge: {
      position: "absolute",
      top: "16px",
      right: "16px",
      padding: "8px 16px",
      borderRadius: "24px",
      fontSize: "13px",
      fontWeight: "700",
      backgroundColor: product.stock > 0 ? "#10b981" : "#ef4444",
      color: "white",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
      backdropFilter: "blur(10px)",
    },
    storeBadge: {
      position: "absolute",
      top: "16px",
      left: "16px",
      padding: "8px 16px",
      borderRadius: "24px",
      fontSize: "12px",
      fontWeight: "700",
      backgroundColor: "rgba(251, 191, 36, 0.95)",
      color: "#78350f",
      boxShadow: "0 4px 12px rgba(251, 191, 36, 0.3)",
      backdropFilter: "blur(10px)",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },
    content: {
      padding: "24px",
      flex: "1",
      display: "flex",
      flexDirection: "column",
    },
    title: {
      fontSize: "22px",
      fontWeight: "700",
      color: "#0f172a",
      marginBottom: "8px",
      lineHeight: "1.3",
    },
    description: {
      fontSize: "15px",
      color: "#64748b",
      marginBottom: "20px",
      lineHeight: "1.6",
      flex: "1",
      display: "-webkit-box",
      WebkitLineClamp: "3",
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
    },
    priceSection: {
      display: "flex",
      alignItems: "baseline",
      gap: "8px",
      marginBottom: "20px",
    },
    price: {
      fontSize: "32px",
      fontWeight: "800",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    },
    quantitySection: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "16px",
    },
    quantityControl: {
      display: "flex",
      alignItems: "center",
      gap: "0",
      border: "2px solid #e2e8f0",
      borderRadius: "12px",
      overflow: "hidden",
    },
    quantityButton: {
      width: "44px",
      height: "44px",
      border: "none",
      background: "#f8fafc",
      color: "#475569",
      fontSize: "20px",
      fontWeight: "700",
      cursor: "pointer",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    quantityDisplay: {
      width: "50px",
      height: "44px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "16px",
      fontWeight: "700",
      color: "#0f172a",
      borderLeft: "2px solid #e2e8f0",
      borderRight: "2px solid #e2e8f0",
      background: "white",
    },
    quantityLabel: {
      fontSize: "14px",
      color: "#64748b",
      fontWeight: "600",
    },
    addButton: {
      width: "100%",
      padding: "16px",
      borderRadius: "12px",
      border: "none",
      fontWeight: "700",
      fontSize: "16px",
      cursor: product.stock === 0 || adding ? "not-allowed" : "pointer",
      background: product.stock === 0 
        ? "#e2e8f0" 
        : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "white",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      boxShadow: product.stock === 0 
        ? "none" 
        : "0 8px 16px rgba(102, 126, 234, 0.3)",
      opacity: adding ? 0.7 : 1,
    },
  };

  return (
    <div 
      style={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onViewDetails}
    >
      <div style={styles.imageContainer}>
        {!imageError && product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.title}
            style={styles.image}
            onError={() => setImageError(true)}
          />
        ) : (
          <div style={styles.placeholder}>📦</div>
        )}
        {storeName && (
          <div style={styles.storeBadge}>
            <span>🏪</span>
            <span>{storeName}</span>
          </div>
        )}
        <div style={styles.stockBadge}>
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </div>
      </div>

      <div style={styles.content}>
        <h3 style={styles.title}>{product.title}</h3>
        <p style={styles.description}>{product.description}</p>

        <div style={styles.priceSection}>
          <span style={styles.price}>${product.price}</span>
        </div>

        {product.stock > 0 && (
          <div style={styles.quantitySection} onClick={(e) => e.stopPropagation()}>
            <div style={styles.quantityControl}>
              <button
                style={styles.quantityButton}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#667eea";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#f8fafc";
                  e.currentTarget.style.color = "#475569";
                }}
              >
                −
              </button>
              <div style={styles.quantityDisplay}>{quantity}</div>
              <button
                style={styles.quantityButton}
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#667eea";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#f8fafc";
                  e.currentTarget.style.color = "#475569";
                }}
              >
                +
              </button>
            </div>
            <span style={styles.quantityLabel}>Quantity</span>
          </div>
        )}

        <button
          style={styles.addButton}
          disabled={product.stock === 0 || adding}
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product.productId, quantity);
          }}
          onMouseEnter={(e) => {
            if (product.stock > 0 && !adding) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 12px 24px rgba(102, 126, 234, 0.4)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = product.stock === 0 
              ? "none" 
              : "0 8px 16px rgba(102, 126, 234, 0.3)";
          }}
        >
          {adding ? "Adding to Cart..." : product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

/* ------------------------- USER DASHBOARD -------------------------- */
const UserDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const loadProducts = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/products`);
      const data = await res.json();
      setProducts(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      console.error("Failed to load products", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const searchProducts = async (query) => {
    if (!query.trim()) {
      loadProducts();
      return;
    }

    try {
      setIsSearching(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/products/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setProducts(Array.isArray(data.products) ? data.products : []);
    } catch (err) {
      console.error("Search failed", err);
      setProducts([]);
    } finally {
      setIsSearching(false);
    }
  };

  const loadProductDetails = async (productId) => {
    try {
      setLoadingDetails(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/products/${productId}`);
      const data = await res.json();
      console.log("Product details loaded:", data);
      setSelectedProduct(data);
      setShowDetailsModal(true);
    } catch (err) {
      console.error("Failed to load product details", err);
      alert("Failed to load product details");
    } finally {
      setLoadingDetails(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery !== "") {
        searchProducts(searchQuery);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    if (value === "") {
      loadProducts();
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    loadProducts();
  };

  const handleViewDetails = (product) => {
    loadProductDetails(product.productId);
  };

  const handleCloseDetails = () => {
    setShowDetailsModal(false);
    setSelectedProduct(null);
  };

  /* ------------------------- ADD TO CART -------------------------- */
  const handleAddToCart = async (productId, quantity) => {
    try {
      setAddingId(productId);

      const token = localStorage.getItem("idToken");

      await fetch(`${import.meta.env.VITE_API_URL}/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: [
            {
              productId,
              quantity,
            },
          ],
        }),
      });

      alert(`Added ${quantity} item(s) to cart ✅`);
    } catch (err) {
      console.error("Add to cart failed", err);
      alert("Failed to add to cart");
    } finally {
      setAddingId(null);
    }
  };

  const styles = {
    dashboard: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #e0e7ff 100%)",
      padding: "40px 20px 80px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    },
    container: {
      maxWidth: "1400px",
      margin: "0 auto",
    },
    header: {
      marginBottom: "48px",
      textAlign: "center",
    },
    title: {
      fontSize: "48px",
      fontWeight: "800",
      color: "#0f172a",
      marginBottom: "12px",
      letterSpacing: "-0.02em",
    },
    subtitle: {
      fontSize: "18px",
      color: "#64748b",
      fontWeight: "500",
    },
    searchContainer: {
      maxWidth: "600px",
      margin: "0 auto 48px",
      position: "relative",
    },
    searchWrapper: {
      position: "relative",
      display: "flex",
      alignItems: "center",
    },
    searchIcon: {
      position: "absolute",
      left: "20px",
      fontSize: "20px",
      color: "#94a3b8",
      pointerEvents: "none",
    },
    searchInput: {
      width: "100%",
      padding: "18px 60px 18px 56px",
      fontSize: "16px",
      border: "2px solid #e2e8f0",
      borderRadius: "16px",
      outline: "none",
      transition: "all 0.3s ease",
      backgroundColor: "white",
      fontFamily: "inherit",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
    },
    clearButton: {
      position: "absolute",
      right: "16px",
      width: "32px",
      height: "32px",
      border: "none",
      borderRadius: "50%",
      background: "#ef4444",
      color: "white",
      fontSize: "18px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.2s",
      opacity: 0.9,
    },
    searchResults: {
      marginTop: "16px",
      fontSize: "14px",
      color: "#64748b",
      textAlign: "center",
      fontWeight: "500",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
      gap: "32px",
    },
    loadingContainer: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "120px 20px",
      gap: "24px",
    },
    loadingDots: {
      display: "flex",
      gap: "12px",
    },
    dot: {
      width: "16px",
      height: "16px",
      backgroundColor: "#667eea",
      borderRadius: "50%",
      animation: "bounce 1.4s infinite ease-in-out",
    },
    loadingText: {
      color: "#64748b",
      fontWeight: "600",
      fontSize: "18px",
    },
    emptyState: {
      textAlign: "center",
      padding: "120px 20px",
      background: "white",
      borderRadius: "24px",
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)",
      border: "1px solid #e2e8f0",
    },
    emptyIcon: {
      fontSize: "80px",
      marginBottom: "24px",
      opacity: 0.5,
    },
    emptyTitle: {
      fontSize: "28px",
      fontWeight: "700",
      color: "#1e293b",
      marginBottom: "12px",
    },
    emptyText: {
      fontSize: "18px",
      color: "#64748b",
    },
  };

  if (loading) {
    return (
      <div style={styles.dashboard}>
        <Navbar />
        <div style={styles.container}>
          <div style={styles.loadingContainer}>
            <div style={styles.loadingDots}>
              <div style={{ ...styles.dot, animationDelay: "0s" }}></div>
              <div style={{ ...styles.dot, animationDelay: "0.15s" }}></div>
              <div style={{ ...styles.dot, animationDelay: "0.3s" }}></div>
            </div>
            <p style={styles.loadingText}>Loading products...</p>
          </div>
          <style>{`
            @keyframes bounce {
              0%, 80%, 100% { transform: translateY(0); }
              40% { transform: translateY(-20px); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.dashboard}>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Discover Products</h1>
          <p style={styles.subtitle}>
            {products.length > 0 
              ? `Browse ${products.length} amazing ${products.length === 1 ? 'product' : 'products'}` 
              : "Explore our collection"}
          </p>
        </div>

        {/* Search Bar */}
        <div style={styles.searchContainer}>
          <div style={styles.searchWrapper}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search products by name, description, category, or brand..."
              value={searchQuery}
              onChange={handleSearchChange}
              style={styles.searchInput}
              onFocus={(e) => {
                e.target.style.borderColor = "#667eea";
                e.target.style.boxShadow = "0 8px 24px rgba(102, 126, 234, 0.15)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#e2e8f0";
                e.target.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.05)";
              }}
            />
            {searchQuery && (
              <button
                onClick={handleClearSearch}
                style={styles.clearButton}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "1";
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "0.9";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                ✕
              </button>
            )}
          </div>
          {searchQuery && (
            <div style={styles.searchResults}>
              {isSearching ? (
                "Searching..."
              ) : (
                `Found ${products.length} ${products.length === 1 ? 'result' : 'results'} for "${searchQuery}"`
              )}
            </div>
          )}
        </div>

        {products.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📦</div>
            <h2 style={styles.emptyTitle}>
              {searchQuery ? "No products found" : "No products available"}
            </h2>
            <p style={styles.emptyText}>
              {searchQuery 
                ? `Try adjusting your search for "${searchQuery}"` 
                : "Check back soon for new arrivals"}
            </p>
          </div>
        ) : (
          <div style={styles.grid}>
            {products.map((product) => (
              <ProductCard
                key={product.productId}
                product={product}
                onAddToCart={handleAddToCart}
                adding={addingId === product.productId}
                onViewDetails={() => handleViewDetails(product)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={showDetailsModal}
        onClose={handleCloseDetails}
        onAddToCart={handleAddToCart}
        adding={addingId === selectedProduct?.productId}
      />
    </div>
  );
};

export default UserDashboard;