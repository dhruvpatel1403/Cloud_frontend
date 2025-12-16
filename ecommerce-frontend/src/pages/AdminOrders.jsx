import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("idToken");

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("idToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/order/my-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to fetch orders");

      const data = await res.json();
      setOrders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`${API_URL}/order/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      setOrders((prev) =>
        prev.map((o) =>
          o.orderId === orderId ? { ...o, status: newStatus } : o
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const getStatusBadgeStyle = (status) => {
    const baseStyle = {
      display: "inline-block",
      padding: "8px 16px",
      borderRadius: "20px",
      fontSize: "13px",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
    };

    switch (status) {
      case "DELIVERED":
        return { ...baseStyle, background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", color: "white", boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)" };
      case "SHIPPED":
        return { ...baseStyle, background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)", color: "white", boxShadow: "0 4px 12px rgba(245, 158, 11, 0.3)" };
      default:
        return { ...baseStyle, background: "linear-gradient(135deg, #6b7280 0%, #4b5563 100%)", color: "white", boxShadow: "0 4px 12px rgba(107, 114, 128, 0.3)" };
    }
  };

  if (loading)
    return (
      <>
        <AdminNavbar onLogout={handleLogout} />
        <div style={styles.centerContainer}>
          <div style={styles.loadingDots}>
            <div style={{ ...styles.dot, animationDelay: "0s" }}></div>
            <div style={{ ...styles.dot, animationDelay: "0.15s" }}></div>
            <div style={{ ...styles.dot, animationDelay: "0.3s" }}></div>
          </div>
          <p style={styles.loadingText}>Loading orders...</p>
        </div>
      </>
    );

  if (error)
    return (
      <>
        <AdminNavbar onLogout={handleLogout} />
        <div style={styles.centerContainer}>
          <div style={styles.errorBox}>
            <div style={styles.errorIcon}>⚠️</div>
            <p style={styles.errorText}>{error}</p>
          </div>
        </div>
      </>
    );

  return (
    <>
      <AdminNavbar onLogout={handleLogout} />
      <div style={styles.dashboard}>
        <div style={styles.container}>
          <div style={styles.header}>
            <div>
              <h1 style={styles.title}>Store Orders</h1>
              <p style={styles.subtitle}>Manage and track all your orders</p>
            </div>
            <div style={styles.orderCount}>
              📦 {orders.length} {orders.length === 1 ? "Order" : "Orders"}
            </div>
          </div>

          {orders.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>📭</div>
              <h2 style={styles.emptyTitle}>No orders found</h2>
              <p style={styles.emptyText}>Orders will appear here once customers start purchasing</p>
            </div>
          ) : (
            <div style={styles.ordersList}>
              {orders.map((order) => (
                <OrderCard 
                  key={order.orderId} 
                  order={order} 
                  onUpdateStatus={updateStatus}
                  getStatusBadgeStyle={getStatusBadgeStyle}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/* ---------- ORDER CARD COMPONENT ---------- */
function OrderCard({ order, onUpdateStatus, getStatusBadgeStyle }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={{
        ...styles.orderCard,
        transform: isHovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: isHovered 
          ? "0 20px 40px rgba(0, 0, 0, 0.12)" 
          : "0 8px 24px rgba(0, 0, 0, 0.08)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={styles.orderHeader}>
        <div style={styles.orderInfo}>
          <div style={styles.orderIdContainer}>
            <span style={styles.orderLabel}>🆔 Order ID:</span>
            <span style={styles.orderId}>{order.orderId}</span>
          </div>
          <div style={styles.userIdContainer}>
            <span style={styles.orderLabel}>👤 User ID:</span>
            <span style={styles.userId}>{order.userId}</span>
          </div>
        </div>
        <div style={getStatusBadgeStyle(order.status)}>
          {order.status}
        </div>
      </div>

      <div style={styles.itemsContainer}>
        {order.items.map((item) => (
          <OrderItemCard key={item.productId} item={item} />
        ))}
      </div>

      <div style={styles.statusUpdateContainer}>
        <label style={styles.statusLabel}>📝 Update Status:</label>
        <select
          value={order.status}
          onChange={(e) => onUpdateStatus(order.orderId, e.target.value)}
          style={styles.statusSelect}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#667eea";
            e.currentTarget.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "#e2e8f0";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <option value="PENDING">PENDING</option>
          <option value="SHIPPED">SHIPPED</option>
          <option value="DELIVERED">DELIVERED</option>
        </select>
      </div>
    </div>
  );
}

/* ---------- ORDER ITEM CARD ---------- */
function OrderItemCard({ item }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div 
      style={{
        ...styles.itemCard,
        background: isHovered ? "#f7fafc" : "white",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={styles.itemImageContainer}>
        {!imageError && item.product.imageUrl ? (
          <img
            src={item.product.imageUrl}
            alt={item.product.title}
            style={styles.itemImage}
            onError={() => setImageError(true)}
          />
        ) : (
          <div style={styles.imagePlaceholder}>📦</div>
        )}
      </div>
      <div style={styles.itemDetails}>
        <div style={styles.itemTitle}>{item.product.title}</div>
        <div style={styles.itemMeta}>
          <span style={styles.itemQuantity}>
            📊 Qty: {item.quantity}
          </span>
          <span style={styles.itemPrice}>
            💰 ${item.product.price}
          </span>
          <span style={styles.itemTotal}>
            Total: ${(item.product.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- ADMIN NAVBAR ---------- */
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
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  dashboard: {
    minHeight: "calc(100vh - 70px)",
    background: "linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #e0e7ff 100%)",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "40px 20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "40px",
    flexWrap: "wrap",
    gap: "20px",
  },
  title: {
    fontSize: "48px",
    fontWeight: "800",
    color: "#0f172a",
    margin: "0 0 8px 0",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    fontSize: "18px",
    color: "#64748b",
    fontWeight: "500",
    margin: 0,
  },
  orderCount: {
    background: "white",
    color: "#667eea",
    padding: "12px 24px",
    borderRadius: "16px",
    fontSize: "16px",
    fontWeight: "700",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
    border: "2px solid #e2e8f0",
  },
  centerContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "calc(100vh - 70px)",
    background: "linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #e0e7ff 100%)",
    padding: "40px 20px",
  },
  loadingDots: {
    display: "flex",
    gap: "12px",
    marginBottom: "24px",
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
  errorBox: {
    background: "white",
    padding: "60px 40px",
    borderRadius: "24px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)",
    textAlign: "center",
    maxWidth: "400px",
    border: "1px solid #e2e8f0",
  },
  errorIcon: {
    fontSize: "64px",
    marginBottom: "20px",
  },
  errorText: {
    color: "#ef4444",
    fontSize: "18px",
    margin: "0",
    fontWeight: "600",
  },
  emptyState: {
    background: "white",
    borderRadius: "24px",
    padding: "80px 40px",
    textAlign: "center",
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
    margin: "0 0 12px 0",
  },
  emptyText: {
    fontSize: "18px",
    color: "#64748b",
    margin: "0",
  },
  ordersList: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  orderCard: {
    background: "white",
    borderRadius: "20px",
    padding: "32px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    border: "1px solid #e2e8f0",
  },
  orderHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "24px",
    paddingBottom: "24px",
    borderBottom: "2px solid #f1f5f9",
    flexWrap: "wrap",
    gap: "16px",
  },
  orderInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  orderIdContainer: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },
  userIdContainer: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },
  orderLabel: {
    fontSize: "14px",
    color: "#64748b",
    fontWeight: "600",
  },
  orderId: {
    fontSize: "15px",
    color: "#0f172a",
    fontWeight: "700",
    fontFamily: "monospace",
    background: "#f1f5f9",
    padding: "4px 12px",
    borderRadius: "8px",
  },
  userId: {
    fontSize: "15px",
    color: "#475569",
    fontFamily: "monospace",
    background: "#f8fafc",
    padding: "4px 12px",
    borderRadius: "8px",
  },
  itemsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    marginBottom: "24px",
  },
  itemCard: {
    display: "flex",
    gap: "20px",
    padding: "20px",
    background: "white",
    borderRadius: "16px",
    transition: "all 0.2s",
    border: "2px solid #e2e8f0",
  },
  itemImageContainer: {
    width: "100px",
    height: "100px",
    flexShrink: "0",
  },
  itemImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "12px",
    border: "2px solid #e2e8f0",
  },
  imagePlaceholder: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f1f5f9",
    borderRadius: "12px",
    fontSize: "40px",
    border: "2px solid #e2e8f0",
  },
  itemDetails: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "10px",
    flex: "1",
    minWidth: 0,
  },
  itemTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#0f172a",
    lineHeight: "1.4",
  },
  itemMeta: {
    display: "flex",
    gap: "20px",
    fontSize: "15px",
    flexWrap: "wrap",
  },
  itemQuantity: {
    color: "#64748b",
    fontWeight: "600",
  },
  itemPrice: {
    color: "#64748b",
    fontWeight: "600",
  },
  itemTotal: {
    fontWeight: "800",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  statusUpdateContainer: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    paddingTop: "24px",
    borderTop: "2px solid #f1f5f9",
    flexWrap: "wrap",
  },
  statusLabel: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#0f172a",
  },
  statusSelect: {
    padding: "12px 20px",
    borderRadius: "12px",
    border: "2px solid #e2e8f0",
    fontSize: "15px",
    fontWeight: "700",
    color: "#0f172a",
    cursor: "pointer",
    background: "white",
    transition: "all 0.2s",
    outline: "none",
    minWidth: "160px",
  },
};

// Add keyframe animation
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes bounce {
    0%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-20px); }
  }
  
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