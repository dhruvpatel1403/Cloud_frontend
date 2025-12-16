import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  getMyProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../api/productApi";

const empty = {
  title: "",
  imageUrl: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  brand: "",
  color: "",
  size: "",
};

/* --------------------------- ADMIN NAVBAR -------------------------- */
function AdminNavbar({ onLogout }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div style={styles.navbar}>
      <div style={styles.navContainer}>
        <div style={styles.navLeft}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>S</div>
            <span style={styles.logoText}>Store Admin</span>
          </div>
        </div>

        <div style={styles.links}>
          <NavLink to="/admin/" active={isActive("/admin/")}>
            Dashboard
          </NavLink>
          <NavLink to="/products" active={isActive("/products")}>
            Products
          </NavLink>
          <NavLink to="/adminOrders" active={isActive("/adminOrders")}>
            Orders
          </NavLink>
          <NavLink to="/admin/profile" active={isActive("/admin/profile")}>
            Profile
          </NavLink>
          <button 
            style={styles.logoutBtn} 
            onClick={onLogout}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#dc2626";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(239, 68, 68, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#ef4444";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

function NavLink({ to, active, children }) {
  return (
    <Link
      to={to}
      style={{
        ...styles.link,
        background: active
          ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          : "transparent",
        color: active ? "#fff" : "#4a5568",
        fontWeight: active ? "600" : "500",
        boxShadow: active ? "0 2px 8px rgba(102, 126, 234, 0.3)" : "none",
      }}
    >
      {children}
    </Link>
  );
}

/* ----------------------------- MODAL ----------------------------- */
const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  const overlayStyle = {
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
    animation: "fadeIn 0.3s ease",
  };

  const modalStyle = {
    backgroundColor: "white",
    borderRadius: "20px",
    maxWidth: "600px",
    width: "90%",
    maxHeight: "90vh",
    overflow: "auto",
    position: "relative",
    animation: "slideUp 0.3s ease",
  };

  const closeButtonStyle = {
    position: "absolute",
    top: "20px",
    right: "20px",
    background: "#f7fafc",
    border: "none",
    borderRadius: "50%",
    width: "36px",
    height: "36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "20px",
    color: "#4a5568",
    transition: "all 0.2s ease",
    zIndex: 1,
  };

  const [hoveredClose, setHoveredClose] = useState(false);

  const getCloseButtonStyle = () => ({
    ...closeButtonStyle,
    background: hoveredClose ? "#e2e8f0" : "#f7fafc",
    transform: hoveredClose ? "rotate(90deg)" : "rotate(0deg)",
  });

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
      `}</style>
      <div style={overlayStyle} onClick={onClose}>
        <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
          <button 
            style={getCloseButtonStyle()}
            onClick={onClose}
            onMouseEnter={() => setHoveredClose(true)}
            onMouseLeave={() => setHoveredClose(false)}
          >
            ×
          </button>
          {children}
        </div>
      </div>
    </>
  );
};

/* ---------------------- PRODUCT DETAIL MODAL ---------------------- */
const ProductDetailModal = ({ product, onClose }) => {
  if (!product) return null;

  // Debug logging (will show in browser console)
  console.log("Product in detail modal:", product);
  console.log("Product store info:", product.store);

  const detailStyle = {
    padding: "40px 32px 32px",
  };

  const imageContainerStyle = {
    width: "100%",
    height: "300px",
    borderRadius: "12px",
    overflow: "hidden",
    marginBottom: "24px",
    backgroundColor: "#f7fafc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "700",
    color: "#2d3748",
    marginBottom: "16px",
    lineHeight: "1.3",
  };

  const sectionStyle = {
    marginBottom: "24px",
    paddingBottom: "24px",
    borderBottom: "1px solid #e2e8f0",
  };

  const sectionTitleStyle = {
    fontSize: "16px",
    fontWeight: "700",
    color: "#2d3748",
    marginBottom: "12px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

  const detailGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "16px",
  };

  const detailItemStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  };

  const labelStyle = {
    fontSize: "12px",
    fontWeight: "600",
    color: "#718096",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  };

  const valueStyle = {
    fontSize: "15px",
    color: "#2d3748",
    fontWeight: "500",
  };

  const descriptionStyle = {
    fontSize: "15px",
    color: "#4a5568",
    lineHeight: "1.7",
    whiteSpace: "pre-line",
  };

  const priceBoxStyle = {
    display: "inline-block",
    padding: "12px 24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "12px",
    color: "white",
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "16px",
  };

  const storeCardStyle = {
    background: "linear-gradient(135deg, #f6f8fb 0%, #e9ecf1 100%)",
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    gap: "16px",
    alignItems: "flex-start",
  };

  const storeAvatarStyle = {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "3px solid white",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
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
  };

  const storeInfoStyle = {
    flex: 1,
  };

  const storeNameStyle = {
    fontSize: "18px",
    fontWeight: "700",
    color: "#2d3748",
    marginBottom: "4px",
  };

  const storeDetailStyle = {
    fontSize: "13px",
    color: "#718096",
    marginBottom: "2px",
  };

  return (
    <Modal isOpen={true} onClose={onClose}>
      <div style={detailStyle}>
        {/* Product Image */}
        <div style={imageContainerStyle}>
          <img src={product.imageUrl} alt={product.title} style={imageStyle} />
        </div>

        {/* Product Title & Price */}
        <h2 style={titleStyle}>{product.title}</h2>
        <div style={priceBoxStyle}>${product.price}</div>

        {/* Description */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>
            <span>📝</span>
            Description
          </h3>
          <p style={descriptionStyle}>{product.description}</p>
        </div>

        {/* Product Details */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>
            <span>📋</span>
            Product Details
          </h3>
          <div style={detailGridStyle}>
            <div style={detailItemStyle}>
              <span style={labelStyle}>Stock</span>
              <span style={valueStyle}>{product.stock} units</span>
            </div>
            {product.category && (
              <div style={detailItemStyle}>
                <span style={labelStyle}>Category</span>
                <span style={valueStyle}>{product.category}</span>
              </div>
            )}
            {product.brand && (
              <div style={detailItemStyle}>
                <span style={labelStyle}>Brand</span>
                <span style={valueStyle}>{product.brand}</span>
              </div>
            )}
            {product.color && (
              <div style={detailItemStyle}>
                <span style={labelStyle}>Color</span>
                <span style={valueStyle}>{product.color}</span>
              </div>
            )}
            {product.size && (
              <div style={detailItemStyle}>
                <span style={labelStyle}>Size</span>
                <span style={valueStyle}>{product.size}</span>
              </div>
            )}
          </div>
        </div>

        {/* Store Information */}
        {product.store && (
          <div>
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
      </div>
    </Modal>
  );
};

/* --------------------------- PRODUCT FORM -------------------------- */
const ProductForm = ({ editing, onSuccess, onCancel }) => {
  const [form, setForm] = useState(empty);
  const [focusedInput, setFocusedInput] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);

  useEffect(() => {
    if (editing) {
      setForm(editing);
    } else {
      setForm(empty);
    }
  }, [editing]);

  const handleSubmit = async () => {
    if (
      !form.title ||
      !form.imageUrl ||
      !form.description ||
      form.price === "" ||
      form.stock === "" ||
      !form.category ||
      !form.brand
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      if (editing) {
        await updateProduct(editing.productId, form);
      } else {
        await addProduct(form);
      }
      setForm(empty);
      onSuccess();
    } catch (err) {
      console.error("Save failed", err);
      alert("Failed to save product");
    }
  };

  const containerStyle = {
    padding: "28px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "18px",
  };

  const innerFormStyle = {
    background: "white",
    padding: "24px",
    borderRadius: "14px",
  };

  const headingStyle = {
    margin: "0 0 24px 0",
    fontSize: "24px",
    fontWeight: "700",
    color: "#2d3748",
    textAlign: "center",
    letterSpacing: "-0.4px",
  };

  const inputGroupStyle = {
    marginBottom: "16px",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "6px",
    fontSize: "13px",
    fontWeight: "600",
    color: "#4a5568",
    letterSpacing: "0.25px",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    fontSize: "14px",
    border: "2px solid #e2e8f0",
    borderRadius: "9px",
    outline: "none",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    boxSizing: "border-box",
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "90px",
    resize: "vertical",
  };

  const buttonContainerStyle = {
    display: "flex",
    gap: "10px",
    marginTop: "24px",
  };

  const primaryButtonStyle = {
    flex: "1",
    padding: "12px 20px",
    fontSize: "15px",
    fontWeight: "600",
    color: "white",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    border: "none",
    borderRadius: "9px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 14px rgba(102, 126, 234, 0.4)",
  };

  const secondaryButtonStyle = {
    flex: "1",
    padding: "12px 20px",
    fontSize: "15px",
    fontWeight: "600",
    color: "#4a5568",
    background: "white",
    border: "2px solid #e2e8f0",
    borderRadius: "9px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  const getInputStyle = (inputName) => ({
    ...inputStyle,
    borderColor: focusedInput === inputName ? "#667eea" : "#e2e8f0",
    boxShadow:
      focusedInput === inputName
        ? "0 0 0 3px rgba(102, 126, 234, 0.1)"
        : "none",
  });

  const getTextareaStyle = (inputName) => ({
    ...textareaStyle,
    borderColor: focusedInput === inputName ? "#667eea" : "#e2e8f0",
    boxShadow:
      focusedInput === inputName
        ? "0 0 0 3px rgba(102, 126, 234, 0.1)"
        : "none",
  });

  const getPrimaryButtonStyle = () => ({
    ...primaryButtonStyle,
    transform:
      hoveredButton === "primary" ? "translateY(-2px)" : "translateY(0)",
    boxShadow:
      hoveredButton === "primary"
        ? "0 6px 18px rgba(102, 126, 234, 0.5)"
        : "0 4px 14px rgba(102, 126, 234, 0.4)",
  });

  const getSecondaryButtonStyle = () => ({
    ...secondaryButtonStyle,
    borderColor: hoveredButton === "secondary" ? "#cbd5e0" : "#e2e8f0",
    background: hoveredButton === "secondary" ? "#f7fafc" : "white",
  });

  return (
    <div style={containerStyle}>
      <div style={innerFormStyle}>
        <h3 style={headingStyle}>
          {editing ? "Edit Product" : "Add New Product"}
        </h3>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Product Title *</label>
          <input
            placeholder="Enter product title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            onFocus={() => setFocusedInput("title")}
            onBlur={() => setFocusedInput(null)}
            style={getInputStyle("title")}
          />
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Image URL *</label>
          <input
            placeholder="https://example.com/image.jpg"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            onFocus={() => setFocusedInput("imageUrl")}
            onBlur={() => setFocusedInput(null)}
            style={getInputStyle("imageUrl")}
          />
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Description *</label>
          <textarea
            placeholder="Enter product description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            onFocus={() => setFocusedInput("description")}
            onBlur={() => setFocusedInput(null)}
            style={getTextareaStyle("description")}
          />
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          <div style={{ ...inputGroupStyle, flex: "1" }}>
            <label style={labelStyle}>Price ($) *</label>
            <input
              placeholder="0.00"
              type="number"
              step="0.01"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
              onFocus={() => setFocusedInput("price")}
              onBlur={() => setFocusedInput(null)}
              style={getInputStyle("price")}
            />
          </div>

          <div style={{ ...inputGroupStyle, flex: "1" }}>
            <label style={labelStyle}>Stock *</label>
            <input
              placeholder="0"
              type="number"
              value={form.stock}
              onChange={(e) =>
                setForm({ ...form, stock: e.target.value })
              }
              onFocus={() => setFocusedInput("stock")}
              onBlur={() => setFocusedInput(null)}
              style={getInputStyle("stock")}
            />
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          <div style={{ ...inputGroupStyle, flex: "1" }}>
            <label style={labelStyle}>Category *</label>
            <input
              placeholder="e.g., Electronics"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              onFocus={() => setFocusedInput("category")}
              onBlur={() => setFocusedInput(null)}
              style={getInputStyle("category")}
            />
          </div>

          <div style={{ ...inputGroupStyle, flex: "1" }}>
            <label style={labelStyle}>Brand *</label>
            <input
              placeholder="e.g., BrandX"
              value={form.brand}
              onChange={(e) =>
                setForm({ ...form, brand: e.target.value })
              }
              onFocus={() => setFocusedInput("brand")}
              onBlur={() => setFocusedInput(null)}
              style={getInputStyle("brand")}
            />
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          <div style={{ ...inputGroupStyle, flex: "1" }}>
            <label style={labelStyle}>Color</label>
            <input
              placeholder="e.g., Red"
              value={form.color}
              onChange={(e) =>
                setForm({ ...form, color: e.target.value })
              }
              onFocus={() => setFocusedInput("color")}
              onBlur={() => setFocusedInput(null)}
              style={getInputStyle("color")}
            />
          </div>

          <div style={{ ...inputGroupStyle, flex: "1" }}>
            <label style={labelStyle}>Size</label>
            <input
              placeholder="e.g., M"
              value={form.size}
              onChange={(e) =>
                setForm({ ...form, size: e.target.value })
              }
              onFocus={() => setFocusedInput("size")}
              onBlur={() => setFocusedInput(null)}
              style={getInputStyle("size")}
            />
          </div>
        </div>

        <div style={buttonContainerStyle}>
          <button
            onClick={handleSubmit}
            style={getPrimaryButtonStyle()}
            onMouseEnter={() => setHoveredButton("primary")}
            onMouseLeave={() => setHoveredButton(null)}
          >
            {editing ? "Update Product" : "Add Product"}
          </button>

          <button
            onClick={onCancel}
            style={getSecondaryButtonStyle()}
            onMouseEnter={() => setHoveredButton("secondary")}
            onMouseLeave={() => setHoveredButton(null)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

/* --------------------------- PRODUCT CARD -------------------------- */
const ProductCard = ({ product, onEdit, onDelete, onViewDetails }) => {
  const [hoveredButton, setHoveredButton] = useState(null);
  const [imageError, setImageError] = useState(false);

  // Debug logging
  console.log("Product in card:", product);
  console.log("Store in product:", product.store);

  const cardStyle = {
    backgroundColor: "white",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    transition: "all 0.3s ease",
    display: "flex",
    flexDirection: "column",
    height: "100%",
    cursor: "pointer",
  };

  const imageContainerStyle = {
    width: "100%",
    height: "200px",
    overflow: "hidden",
    backgroundColor: "#f7fafc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  };

  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  const placeholderStyle = {
    fontSize: "48px",
    color: "#cbd5e0",
  };

  const storeBadgeStyle = {
    position: "absolute",
    top: "12px",
    right: "12px",
    background: "rgba(245, 158, 11, 0.95)",
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "600",
    backdropFilter: "blur(8px)",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
  };

  const contentStyle = {
    padding: "20px",
    flex: "1",
    display: "flex",
    flexDirection: "column",
  };

  const titleStyle = {
    fontSize: "20px",
    fontWeight: "700",
    color: "#2d3748",
    marginBottom: "8px",
    lineHeight: "1.3",
  };

  const descriptionStyle = {
    fontSize: "14px",
    color: "#718096",
    marginBottom: "16px",
    lineHeight: "1.6",
    flex: "1",
    display: "-webkit-box",
    WebkitLineClamp: "2",
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  };

  const metaRowStyle = {
    display: "flex",
    gap: "8px",
    marginBottom: "12px",
    flexWrap: "wrap",
  };

  const metaBadgeStyle = {
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: "600",
    backgroundColor: "#e2e8f0",
    color: "#4a5568",
  };

  const priceStockStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
    paddingBottom: "16px",
    borderBottom: "1px solid #e2e8f0",
  };

  const priceStyle = {
    fontSize: "24px",
    fontWeight: "700",
    color: "#667eea",
  };

  const stockBadgeStyle = {
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    backgroundColor: product.stock > 10 ? "#c6f6d5" : "#fed7d7",
    color: product.stock > 10 ? "#22543d" : "#742a2a",
  };

  const buttonContainerStyle = {
    display: "flex",
    gap: "8px",
  };

  const buttonStyle = {
    flex: "1",
    padding: "10px 16px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.2s ease",
  };

  const viewButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#48bb78",
    color: "white",
  };

  const editButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#667eea",
    color: "white",
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#fc8181",
    color: "white",
  };

  const getViewButtonStyle = () => ({
    ...viewButtonStyle,
    transform: hoveredButton === "view" ? "translateY(-2px)" : "translateY(0)",
    boxShadow: hoveredButton === "view" ? "0 4px 12px rgba(72, 187, 120, 0.4)" : "none",
  });

  const getEditButtonStyle = () => ({
    ...editButtonStyle,
    transform: hoveredButton === "edit" ? "translateY(-2px)" : "translateY(0)",
    boxShadow: hoveredButton === "edit" ? "0 4px 12px rgba(102, 126, 234, 0.4)" : "none",
  });

  const getDeleteButtonStyle = () => ({
    ...deleteButtonStyle,
    transform: hoveredButton === "delete" ? "translateY(-2px)" : "translateY(0)",
    boxShadow: hoveredButton === "delete" ? "0 4px 12px rgba(252, 129, 129, 0.4)" : "none",
  });

  // Get store name from store object if available
  const storeName = product.store?.storeName || product.store?.sellerName;
  console.log("Store name to display:", storeName);

  return (
    <div style={cardStyle} onClick={() => onViewDetails(product)}>
      <div style={imageContainerStyle}>
        {storeName && (
          <div style={storeBadgeStyle}>
            🏪 {storeName}
          </div>
        )}
        {!imageError && product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.title}
            style={imageStyle}
            onError={() => setImageError(true)}
          />
        ) : (
          <div style={placeholderStyle}>📦</div>
        )}
      </div>
      <div style={contentStyle}>
        <h3 style={titleStyle}>{product.title}</h3>
        <p style={descriptionStyle}>{product.description}</p>
        
        <div style={metaRowStyle}>
          {product.category && <span style={metaBadgeStyle}>📁 {product.category}</span>}
          {product.brand && <span style={metaBadgeStyle}>🏷️ {product.brand}</span>}
          {product.color && <span style={metaBadgeStyle}>🎨 {product.color}</span>}
          {product.size && <span style={metaBadgeStyle}>📏 {product.size}</span>}
        </div>

        <div style={priceStockStyle}>
          <span style={priceStyle}>${product.price}</span>
          <span style={stockBadgeStyle}>Stock: {product.stock}</span>
        </div>
        <div style={buttonContainerStyle} onClick={(e) => e.stopPropagation()}>
          <button
            style={getViewButtonStyle()}
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            onMouseEnter={() => setHoveredButton("view")}
            onMouseLeave={() => setHoveredButton(null)}
          >
            View
          </button>
          <button
            style={getEditButtonStyle()}
            onClick={(e) => {
              e.stopPropagation();
              onEdit(product);
            }}
            onMouseEnter={() => setHoveredButton("edit")}
            onMouseLeave={() => setHoveredButton(null)}
          >
            Edit
          </button>
          <button
            style={getDeleteButtonStyle()}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(product.productId);
            }}
            onMouseEnter={() => setHoveredButton("delete")}
            onMouseLeave={() => setHoveredButton(null)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

/* ------------------------- PRODUCTS PAGE -------------------------- */
const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [hoveredAddButton, setHoveredAddButton] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("idToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  const loadProducts = async () => {
    try {
      const data = await getMyProducts();
      console.log("Loaded products:", data);
      setProducts(data);
    } catch (err) {
      console.error("Failed to load products", err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete product?")) return;
    await deleteProduct(id);
    loadProducts();
  };

  const handleAddClick = () => {
    setEditing(null);
    setShowForm(true);
  };

  const handleEdit = (product) => {
    setEditing(product);
    setShowForm(true);
  };

  const handleViewDetails = (product) => {
    console.log("Viewing product details:", product);
    setSelectedProduct(product);
  };

  const dashboardStyle = {
    minHeight: "calc(100vh - 70px)",
    backgroundColor: "#f8f9fc",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  };

  const containerStyle = {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "40px 20px",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "40px",
  };

  const titleStyle = {
    fontSize: "36px",
    fontWeight: "700",
    color: "#2d3748",
    margin: 0,
    letterSpacing: "-1px",
  };

  const addButtonStyle = {
    padding: "14px 28px",
    fontSize: "16px",
    fontWeight: "600",
    color: "white",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

  const getAddButtonStyle = () => ({
    ...addButtonStyle,
    transform: hoveredAddButton ? "translateY(-2px)" : "translateY(0)",
    boxShadow: hoveredAddButton 
      ? "0 6px 20px rgba(102, 126, 234, 0.5)" 
      : "0 4px 15px rgba(102, 126, 234, 0.4)",
  });

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "24px",
  };

  const emptyStateStyle = {
    textAlign: "center",
    padding: "60px 20px",
    color: "#718096",
  };

  const emptyIconStyle = {
    fontSize: "64px",
    marginBottom: "16px",
  };

  const emptyTextStyle = {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "8px",
  };

  return (
    <>
      <AdminNavbar onLogout={handleLogout} />
      <div style={dashboardStyle}>
        <div style={containerStyle}>
          <div style={headerStyle}>
            <h1 style={titleStyle}>Products</h1>
            <button 
              onClick={handleAddClick}
              style={getAddButtonStyle()}
              onMouseEnter={() => setHoveredAddButton(true)}
              onMouseLeave={() => setHoveredAddButton(false)}
            >
              <span style={{ fontSize: "20px" }}>+</span>
              Add Product
            </button>
          </div>

          {products.length === 0 ? (
            <div style={emptyStateStyle}>
              <div style={emptyIconStyle}>📦</div>
              <div style={emptyTextStyle}>No products yet</div>
              <div>Click "Add Product" to create your first product</div>
            </div>
          ) : (
            <div style={gridStyle}>
              {products.map((product) => (
                <ProductCard
                  key={product.productId}
                  product={product}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          )}

          <Modal isOpen={showForm} onClose={() => {
            setEditing(null);
            setShowForm(false);
          }}>
            <ProductForm
              editing={editing}
              onCancel={() => {
                setEditing(null);
                setShowForm(false);
              }}
              onSuccess={() => {
                setEditing(null);
                setShowForm(false);
                loadProducts();
              }}
            />
          </Modal>

          {selectedProduct && (
            <ProductDetailModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
            />
          )}
        </div>
      </div>
    </>
  );
};

const styles = {
  logoutBtn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#ef4444",
    color: "white",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  navbar: {
    background: "white",
    borderBottom: "1px solid #e2e8f0",
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  navContainer: {
    maxWidth: "1400px",
    margin: "0 auto",
    height: "70px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
  },
  navLeft: {
    display: "flex",
    alignItems: "center",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  logoIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    fontWeight: "700",
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
  },
  logoText: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#1a202c",
    letterSpacing: "-0.5px",
  },
  links: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
  },
  link: {
    padding: "10px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "15px",
    transition: "all 0.2s",
    cursor: "pointer",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
};

// Add hover effects
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  a[style*="link"]:hover {
    background: #f7fafc !important;
    transform: translateY(-1px);
  }
  
  a[style*="gradient"]:hover {
    background: linear-gradient(135deg, #5568d3 0%, #6b3f8f 100%) !important;
    transform: translateY(-1px);
  }
`;
document.head.appendChild(styleSheet);

export default ProductsPage;