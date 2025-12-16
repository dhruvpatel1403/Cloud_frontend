import { Link, useLocation, useNavigate } from "react-router-dom";


export default function AdminNavbar() {
  const location = useLocation();
  const navigate = useNavigate();


  const isActive = (path) => location.pathname === path;
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("idToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <div style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.left}>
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
          <button style={styles.logoutBtn} onClick={handleLogout}>
    Logout
  </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- REUSABLE NAV LINK ---------- */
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

/* ---------- STYLES ---------- */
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
  container: {
    maxWidth: "1400px",
    margin: "0 auto",
    height: "70px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
  },
  left: {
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