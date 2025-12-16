import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [hoveredButton, setHoveredButton] = useState(null);

  const styles = {
    navbar: {
      backgroundColor: "white",
      padding: "20px 32px",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "32px", // FIXED: Added proper spacing
      borderBottom: "1px solid #e2e8f0",
      position: "relative", // CHANGED: From sticky to relative to prevent hanging
      zIndex: 1000,
    },
    logoSection: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      cursor: "pointer",
      transition: "transform 0.2s ease",
    },
    logoIcon: {
      fontSize: "28px",
    },
    logoText: {
      fontSize: "26px",
      fontWeight: "800",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      letterSpacing: "-0.02em",
    },
    navLinks: {
      display: "flex",
      gap: "12px",
      alignItems: "center",
    },
    navButton: {
      padding: "12px 24px",
      borderRadius: "12px",
      border: "none",
      background: "#f8fafc",
      cursor: "pointer",
      fontWeight: "600",
      fontSize: "15px",
      color: "#475569",
      transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
      position: "relative",
      overflow: "hidden",
    },
    navButtonHovered: {
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "white",
      transform: "translateY(-2px)",
      boxShadow: "0 8px 16px rgba(102, 126, 234, 0.3)",
    },
    logoutButtonHovered: {
      background: "#ef4444",
      color: "white",
      transform: "translateY(-2px)",
      boxShadow: "0 8px 16px rgba(239, 68, 68, 0.3)",
    },
  };

  const handleLogoHover = (e, isEntering) => {
    if (isEntering) {
      e.currentTarget.style.transform = "scale(1.05)";
    } else {
      e.currentTarget.style.transform = "scale(1)";
    }
  };

  const getButtonStyle = (name, isLogout = false) => {
    if (hoveredButton === name) {
      return {
        ...styles.navButton,
        ...(isLogout ? styles.logoutButtonHovered : styles.navButtonHovered),
      };
    }
    return styles.navButton;
  };
  const handleLogout = () => {
    localStorage.clear();           // ✅ Clear all stored data
    navigate("/login");             // ✅ Redirect to login page
  };

  return (
    <nav style={styles.navbar}>
      <div 
        style={styles.logoSection}
        onClick={() => navigate("/dashboard")}
        onMouseEnter={(e) => handleLogoHover(e, true)}
        onMouseLeave={(e) => handleLogoHover(e, false)}
      >
        <span style={styles.logoIcon}>🛒</span>
        <span style={styles.logoText}>ShopEasy</span>
      </div>

      <div style={styles.navLinks}>
        <button
          style={getButtonStyle('cart')}
          onClick={() => navigate("/cart")}
          onMouseEnter={() => setHoveredButton('cart')}
          onMouseLeave={() => setHoveredButton(null)}
        >
          Cart
        </button>
        <button
          style={getButtonStyle('orders')}
          onClick={() => navigate("/orders")}
          onMouseEnter={() => setHoveredButton('orders')}
          onMouseLeave={() => setHoveredButton(null)}
        >
          Orders
        </button>
        <button
          style={getButtonStyle('profile')}
          onClick={() => navigate("/userProfile")}
          onMouseEnter={() => setHoveredButton('profile')}
          onMouseLeave={() => setHoveredButton(null)}
        >
          Profile
        </button>
        <button
          style={getButtonStyle("logout", true)}
          onClick={handleLogout}
          onMouseEnter={() => setHoveredButton("logout")}
          onMouseLeave={() => setHoveredButton(null)}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;