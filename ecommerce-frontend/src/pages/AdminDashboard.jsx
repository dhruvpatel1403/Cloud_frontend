import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

export default function AdminDashboard() {
  const [data, setData] = useState(null);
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
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/order/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to load dashboard");

      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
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
          <p style={styles.loadingText}>Loading dashboard...</p>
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

  const { totals, ordersByStatus, revenueByDay, topProducts } = data;

  return (
    <>
      <AdminNavbar onLogout={handleLogout} />
      <div style={styles.dashboard}>
        <div style={styles.container}>
          <div style={styles.header}>
            <div>
              <h1 style={styles.title}>Store Dashboard</h1>
              <p style={styles.subtitle}>Track your store's performance at a glance</p>
            </div>
            <div style={styles.timestamp}>
              🕐 Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>

          {/* STAT CARDS */}
          <div style={styles.statsGrid}>
            <StatCard
              title="Total Revenue"
              value={`$${totals.totalRevenue}`}
              icon="💰"
              gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            />
            <StatCard
              title="Total Orders"
              value={totals.totalOrders}
              icon="📦"
              gradient="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
            />
            <StatCard
              title="Items Sold"
              value={totals.totalItemsSold}
              icon="📊"
              gradient="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
            />
          </div>

          {/* STATUS */}
          <Section title="Orders by Status" icon="📋">
            <div style={styles.statusGrid}>
              {Object.entries(ordersByStatus).map(([status, count]) => (
                <StatusCard key={status} status={status} count={count} />
              ))}
            </div>
          </Section>

          {/* REVENUE BY DAY */}
          <Section title="Revenue by Day" icon="📈">
            {revenueByDay.length === 0 ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>📭</div>
                <p style={styles.emptyText}>No revenue data available</p>
              </div>
            ) : (
              <div style={styles.revenueList}>
                {revenueByDay.map((r, index) => (
                  <RevenueItem key={r.date} data={r} index={index} maxRevenue={Math.max(...revenueByDay.map((d) => d.revenue))} />
                ))}
              </div>
            )}
          </Section>

          {/* TOP PRODUCTS */}
          <Section title="Top Products" icon="🏆">
            <div style={styles.productsList}>
              {topProducts.map((p, index) => (
                <TopProductCard key={p.productId} product={p} rank={index + 1} />
              ))}
            </div>
          </Section>
        </div>
      </div>
    </>
  );
}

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

/* ---------- REUSABLE COMPONENTS ---------- */

function StatCard({ title, value, icon, gradient }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={{
        ...styles.statCard,
        transform: isHovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: isHovered 
          ? "0 20px 40px rgba(0, 0, 0, 0.15)" 
          : "0 8px 24px rgba(0, 0, 0, 0.08)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={styles.statHeader}>
        <div style={{ ...styles.statIcon, background: gradient }}>{icon}</div>
        <div style={styles.statTitle}>{title}</div>
      </div>
      <div style={{ ...styles.statValue, background: gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        {value}
      </div>
    </div>
  );
}

function StatusCard({ status, count }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={{
        ...styles.statusCard,
        transform: isHovered ? "scale(1.05)" : "scale(1)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={styles.statusLabel}>{status}</div>
      <div style={styles.statusCount}>{count}</div>
    </div>
  );
}

function RevenueItem({ data, index, maxRevenue }) {
  return (
    <div style={styles.revenueItem}>
      <div style={styles.revenueInfo}>
        <span style={styles.revenueDate}>📅 {data.date}</span>
        <strong style={styles.revenueAmount}>${data.revenue}</strong>
      </div>
      <div style={styles.revenueBar}>
        <div
          style={{
            ...styles.revenueBarFill,
            width: `${(data.revenue / maxRevenue) * 100}%`,
            background: `linear-gradient(90deg, #667eea ${index * 10}%, #764ba2 100%)`,
          }}
        ></div>
      </div>
    </div>
  );
}

function TopProductCard({ product, rank }) {
  const [isHovered, setIsHovered] = useState(false);

  const getRankColor = () => {
    if (rank === 1) return "linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)";
    if (rank === 2) return "linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 100%)";
    if (rank === 3) return "linear-gradient(135deg, #cd7f32 0%, #d4a574 100%)";
    return "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
  };

  return (
    <div 
      style={{
        ...styles.productItem,
        background: isHovered ? "#f7fafc" : "white",
        transform: isHovered ? "translateX(8px)" : "translateX(0)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ ...styles.productRank, background: getRankColor() }}>
        {rank <= 3 ? ["🥇", "🥈", "🥉"][rank - 1] : rank}
      </div>
      <div style={styles.productDetails}>
        <div style={styles.productTitle}>{product.title}</div>
        <div style={styles.productMeta}>
          <span style={styles.productSold}>
            📦 {product.quantitySold} sold
          </span>
        </div>
      </div>
      <div style={styles.productRevenue}>${product.revenue}</div>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <div style={styles.section}>
      <h2 style={styles.sectionTitle}>
        <span style={styles.sectionIcon}>{icon}</span>
        {title}
      </h2>
      <div style={styles.sectionContent}>{children}</div>
    </div>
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
    maxWidth: "1400px",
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
  timestamp: {
    fontSize: "14px",
    color: "#667eea",
    background: "white",
    padding: "10px 20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
    fontWeight: "600",
    border: "1px solid #e2e8f0",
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
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
    marginBottom: "48px",
  },
  statCard: {
    background: "white",
    borderRadius: "20px",
    padding: "28px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    border: "1px solid #e2e8f0",
  },
  statHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "20px",
  },
  statIcon: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
  },
  statTitle: {
    fontSize: "14px",
    color: "#64748b",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  statValue: {
    fontSize: "40px",
    fontWeight: "800",
    letterSpacing: "-1px",
  },
  section: {
    marginBottom: "40px",
  },
  sectionTitle: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: "20px",
    margin: "0 0 20px 0",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  sectionIcon: {
    fontSize: "28px",
  },
  sectionContent: {
    background: "white",
    borderRadius: "20px",
    padding: "32px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
    border: "1px solid #e2e8f0",
  },
  statusGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "20px",
  },
  statusCard: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "16px",
    padding: "24px",
    textAlign: "center",
    color: "white",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 8px 16px rgba(102, 126, 234, 0.3)",
  },
  statusLabel: {
    fontSize: "13px",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    opacity: "0.9",
    marginBottom: "12px",
  },
  statusCount: {
    fontSize: "36px",
    fontWeight: "800",
  },
  revenueList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  revenueItem: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  revenueInfo: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  revenueDate: {
    fontSize: "15px",
    color: "#475569",
    fontWeight: "600",
  },
  revenueAmount: {
    fontSize: "20px",
    fontWeight: "800",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  revenueBar: {
    width: "100%",
    height: "12px",
    background: "#e2e8f0",
    borderRadius: "6px",
    overflow: "hidden",
  },
  revenueBarFill: {
    height: "100%",
    borderRadius: "6px",
    transition: "width 0.8s ease",
    boxShadow: "0 2px 8px rgba(102, 126, 234, 0.3)",
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
  },
  emptyIcon: {
    fontSize: "80px",
    marginBottom: "20px",
    opacity: 0.5,
  },
  emptyText: {
    fontSize: "18px",
    color: "#64748b",
    margin: 0,
    fontWeight: "500",
  },
  productsList: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  productItem: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "20px",
    background: "white",
    borderRadius: "16px",
    border: "2px solid #e2e8f0",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
  },
  productRank: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    fontSize: "20px",
    flexShrink: "0",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
  },
  productDetails: {
    flex: "1",
    minWidth: "0",
  },
  productTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: "6px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  productMeta: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
  },
  productSold: {
    fontSize: "14px",
    color: "#64748b",
    fontWeight: "500",
  },
  productRevenue: {
    fontSize: "24px",
    fontWeight: "800",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    flexShrink: "0",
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