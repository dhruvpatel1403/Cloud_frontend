import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function AdminProfile() {
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // API base URL from environment variable
  const API_URL = import.meta.env.VITE_API_URL;

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("idToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  // Helper function to get auth token
  const getAuthToken = () => {
    return localStorage.getItem('idToken') || sessionStorage.getItem('token');
  };

  // Helper function for API calls
  const apiCall = async (endpoint, options = {}) => {
    const token = getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`API call failed: ${response.statusText}`);
    }

    return response.json();
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await apiCall("/profile/me");
      setProfile(data.profile);
      setForm(data.profile);
      setLoading(false);
    } catch (err) {
      setMessage("Failed to load profile");
      setLoading(false);
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setMessage("");
    setLoading(true);

    try {
      await apiCall("/profile/me", {
        method: "PUT",
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          avatar: form.avatar,
          storeName: form.storeName,
          storeDescription: form.storeDescription,
          storeAddress: form.storeAddress,
          storeCity: form.storeCity,
          storeState: form.storeState,
          storeZipCode: form.storeZipCode,
          storeCountry: form.storeCountry,
        }),
      });

      setMessage("Profile updated successfully!");
      setEditMode(false);
      fetchProfile();
    } catch (err) {
      setMessage("Failed to update profile");
      setLoading(false);
      console.error(err);
    }
  };

  const handleCancel = () => {
    setForm(profile);
    setEditMode(false);
    setMessage("");
  };

  const styles = {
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
    loadingContainer: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "24px",
      minHeight: "calc(100vh - 70px)",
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
    header: {
      marginBottom: "40px",
    },
    headerTitle: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "8px",
    },
    title: {
      fontSize: "48px",
      fontWeight: "800",
      color: "#0f172a",
      margin: 0,
      letterSpacing: "-0.02em",
    },
    subtitle: {
      fontSize: "18px",
      color: "#64748b",
      fontWeight: "500",
      margin: 0,
    },
    profileCard: {
      background: "white",
      borderRadius: "20px",
      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
      padding: "32px",
      border: "1px solid #e2e8f0",
      marginBottom: "24px",
    },
    avatarHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      paddingBottom: "24px",
      borderBottom: "2px solid #f1f5f9",
      marginBottom: "32px",
    },
    avatarSection: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
    },
    avatarImage: {
      width: "100px",
      height: "100px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "4px solid #f59e0b",
      boxShadow: "0 8px 16px rgba(245, 158, 11, 0.3)",
    },
    avatarPlaceholder: {
      width: "100px",
      height: "100px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "40px",
      fontWeight: "700",
      color: "white",
      boxShadow: "0 8px 16px rgba(245, 158, 11, 0.3)",
    },
    headerInfo: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    userName: {
      fontSize: "28px",
      fontWeight: "700",
      color: "#0f172a",
      margin: "0",
    },
    userEmail: {
      fontSize: "15px",
      color: "#64748b",
      margin: "0",
    },
    roleBadge: {
      display: "inline-block",
      padding: "6px 14px",
      background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
      color: "white",
      borderRadius: "20px",
      fontSize: "13px",
      fontWeight: "600",
      width: "fit-content",
      boxShadow: "0 4px 6px -1px rgba(245, 158, 11, 0.3)",
    },
    editButton: {
      padding: "12px 24px",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "white",
      border: "none",
      borderRadius: "12px",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.2s",
      boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    successMessage: {
      padding: "14px",
      background: "rgba(34, 197, 94, 0.1)",
      color: "#16a34a",
      borderRadius: "12px",
      marginBottom: "24px",
      textAlign: "center",
      fontWeight: "600",
      border: "1px solid rgba(34, 197, 94, 0.3)",
      animation: "slideIn 0.3s ease",
    },
    errorMessage: {
      padding: "14px",
      background: "rgba(239, 68, 68, 0.1)",
      color: "#dc2626",
      borderRadius: "12px",
      marginBottom: "24px",
      textAlign: "center",
      fontWeight: "600",
      border: "1px solid rgba(239, 68, 68, 0.3)",
      animation: "slideIn 0.3s ease",
    },
    section: {
      marginBottom: "32px",
    },
    sectionTitle: {
      fontSize: "20px",
      fontWeight: "700",
      color: "#0f172a",
      marginBottom: "24px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    fieldsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(2, 1fr)",
      gap: "20px",
    },
    field: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    label: {
      fontSize: "14px",
      fontWeight: "600",
      color: "#64748b",
    },
    value: {
      fontSize: "15px",
      color: "#0f172a",
      padding: "12px 14px",
      background: "#f8fafc",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
    },
    valueReadOnly: {
      fontSize: "15px",
      color: "#64748b",
      padding: "12px 14px",
      background: "#f8fafc",
      borderRadius: "10px",
      fontStyle: "italic",
      border: "1px solid #e2e8f0",
    },
    input: {
      padding: "12px 14px",
      border: "2px solid #e2e8f0",
      borderRadius: "10px",
      fontSize: "15px",
      color: "#0f172a",
      outline: "none",
      transition: "all 0.2s ease",
      background: "white",
    },
    textarea: {
      padding: "12px 14px",
      border: "2px solid #e2e8f0",
      borderRadius: "10px",
      fontSize: "15px",
      color: "#0f172a",
      outline: "none",
      transition: "all 0.2s ease",
      background: "white",
      minHeight: "100px",
      resize: "vertical",
      fontFamily: "inherit",
    },
    actionButtons: {
      display: "flex",
      gap: "12px",
      justifyContent: "flex-end",
      marginTop: "32px",
      paddingTop: "24px",
      borderTop: "2px solid #f1f5f9",
    },
    saveButton: {
      padding: "14px 32px",
      background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      color: "white",
      border: "none",
      borderRadius: "12px",
      fontSize: "16px",
      fontWeight: "700",
      cursor: "pointer",
      transition: "all 0.2s",
      boxShadow: "0 10px 15px -3px rgba(16, 185, 129, 0.3)",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    cancelButton: {
      padding: "14px 32px",
      background: "#f1f5f9",
      color: "#64748b",
      border: "none",
      borderRadius: "12px",
      fontSize: "16px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
  };

  if (loading && !profile) {
    return (
      <>
        <AdminNavbar onLogout={handleLogout} />
        <div style={styles.dashboard}>
          <div style={styles.loadingContainer}>
            <div style={styles.loadingDots}>
              <div style={{ ...styles.dot, animationDelay: "0s" }}></div>
              <div style={{ ...styles.dot, animationDelay: "0.15s" }}></div>
              <div style={{ ...styles.dot, animationDelay: "0.3s" }}></div>
            </div>
            <p style={styles.loadingText}>Loading your profile...</p>
          </div>
        </div>
        <style>{`
          @keyframes bounce {
            0%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-20px); }
          }
        `}</style>
      </>
    );
  }

  return (
    <>
      <AdminNavbar onLogout={handleLogout} />
      <div style={styles.dashboard}>
        <div style={styles.container}>
          <style>{`
            @keyframes slideIn {
              from { opacity: 0; transform: translateX(-10px); }
              to { opacity: 1; transform: translateX(0); }
            }
            @keyframes bounce {
              0%, 80%, 100% { transform: translateY(0); }
              40% { transform: translateY(-20px); }
            }
          `}</style>

          <div style={styles.header}>
            <div style={styles.headerTitle}>
              <span style={{ fontSize: "32px" }}>🏪</span>
              <h1 style={styles.title}>Store Admin Profile</h1>
            </div>
            <p style={styles.subtitle}>
              {editMode ? "Update your store and personal information" : "Manage your store settings and profile"}
            </p>
          </div>

          <div style={styles.profileCard}>
            {/* Avatar Header */}
            <div style={styles.avatarHeader}>
              <div style={styles.avatarSection}>
                {profile?.avatar ? (
                  <img src={profile.avatar} alt="avatar" style={styles.avatarImage} />
                ) : (
                  <div style={styles.avatarPlaceholder}>
                    {profile?.name ? profile.name.charAt(0).toUpperCase() : "A"}
                  </div>
                )}
                <div style={styles.headerInfo}>
                  <h2 style={styles.userName}>{profile?.name || "Admin"}</h2>
                  <p style={styles.userEmail}>{profile?.email}</p>
                  <span style={styles.roleBadge}>👑 Store Admin</span>
                </div>
              </div>
              {!editMode && (
                <button
                  style={styles.editButton}
                  onClick={() => setEditMode(true)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 6px 16px rgba(102, 126, 234, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.3)";
                  }}
                >
                  <span>✏️</span>
                  <span>Edit Profile</span>
                </button>
              )}
            </div>

            {/* Message */}
            {message && (
              <div style={message.includes("success") ? styles.successMessage : styles.errorMessage}>
                {message}
              </div>
            )}

            {/* Personal Information */}
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>
                <span>👤</span>
                Personal Information
              </h3>
              <div style={styles.fieldsGrid}>
                <div style={styles.field}>
                  <label style={styles.label}>Full Name</label>
                  {editMode ? (
                    <input
                      name="name"
                      value={form.name || ""}
                      onChange={handleChange}
                      style={styles.input}
                      placeholder="Enter your full name"
                      onFocus={(e) => e.currentTarget.style.borderColor = "#667eea"}
                      onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                    />
                  ) : (
                    <div style={styles.value}>{profile?.name || "Not provided"}</div>
                  )}
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Email Address</label>
                  <div style={styles.valueReadOnly}>{profile?.email}</div>
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Phone Number</label>
                  {editMode ? (
                    <input
                      name="phone"
                      value={form.phone || ""}
                      onChange={handleChange}
                      style={styles.input}
                      placeholder="Enter your phone number"
                      onFocus={(e) => e.currentTarget.style.borderColor = "#667eea"}
                      onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                    />
                  ) : (
                    <div style={styles.value}>{profile?.phone || "Not provided"}</div>
                  )}
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Avatar URL</label>
                  {editMode ? (
                    <input
                      name="avatar"
                      value={form.avatar || ""}
                      onChange={handleChange}
                      style={styles.input}
                      placeholder="Enter image URL"
                      onFocus={(e) => e.currentTarget.style.borderColor = "#667eea"}
                      onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                    />
                  ) : (
                    <div style={styles.value}>{profile?.avatar || "Not provided"}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Store Information */}
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>
                <span>🏬</span>
                Store Information
              </h3>
              <div style={styles.fieldsGrid}>
                <div style={styles.field}>
                  <label style={styles.label}>Store Name</label>
                  {editMode ? (
                    <input
                      name="storeName"
                      value={form.storeName || ""}
                      onChange={handleChange}
                      style={styles.input}
                      placeholder="Enter your store name"
                      onFocus={(e) => e.currentTarget.style.borderColor = "#667eea"}
                      onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                    />
                  ) : (
                    <div style={styles.value}>{profile?.storeName || "Not provided"}</div>
                  )}
                </div>

                <div style={{...styles.field, gridColumn: "1 / -1"}}>
                  <label style={styles.label}>Store Description</label>
                  {editMode ? (
                    <textarea
                      name="storeDescription"
                      value={form.storeDescription || ""}
                      onChange={handleChange}
                      style={styles.textarea}
                      placeholder="Describe your store and what you sell..."
                      onFocus={(e) => e.currentTarget.style.borderColor = "#667eea"}
                      onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                    />
                  ) : (
                    <div style={styles.value}>{profile?.storeDescription || "Not provided"}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Store Address */}
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>
                <span>📍</span>
                Store Address
              </h3>
              <div style={styles.fieldsGrid}>
                <div style={{...styles.field, gridColumn: "1 / -1"}}>
                  <label style={styles.label}>Street Address</label>
                  {editMode ? (
                    <input
                      name="storeAddress"
                      value={form.storeAddress || ""}
                      onChange={handleChange}
                      style={styles.input}
                      placeholder="123 Business Street, Suite 100"
                      onFocus={(e) => e.currentTarget.style.borderColor = "#667eea"}
                      onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                    />
                  ) : (
                    <div style={styles.value}>{profile?.storeAddress || "Not provided"}</div>
                  )}
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>City</label>
                  {editMode ? (
                    <input
                      name="storeCity"
                      value={form.storeCity || ""}
                      onChange={handleChange}
                      style={styles.input}
                      placeholder="City"
                      onFocus={(e) => e.currentTarget.style.borderColor = "#667eea"}
                      onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                    />
                  ) : (
                    <div style={styles.value}>{profile?.storeCity || "Not provided"}</div>
                  )}
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>State/Province</label>
                  {editMode ? (
                    <input
                      name="storeState"
                      value={form.storeState || ""}
                      onChange={handleChange}
                      style={styles.input}
                      placeholder="State"
                      onFocus={(e) => e.currentTarget.style.borderColor = "#667eea"}
                      onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                    />
                  ) : (
                    <div style={styles.value}>{profile?.storeState || "Not provided"}</div>
                  )}
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>ZIP Code</label>
                  {editMode ? (
                    <input
                      name="storeZipCode"
                      value={form.storeZipCode || ""}
                      onChange={handleChange}
                      style={styles.input}
                      placeholder="12345"
                      onFocus={(e) => e.currentTarget.style.borderColor = "#667eea"}
                      onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                    />
                  ) : (
                    <div style={styles.value}>{profile?.storeZipCode || "Not provided"}</div>
                  )}
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Country</label>
                  {editMode ? (
                    <input
                      name="storeCountry"
                      value={form.storeCountry || ""}
                      onChange={handleChange}
                      style={styles.input}
                      placeholder="Country"
                      onFocus={(e) => e.currentTarget.style.borderColor = "#667eea"}
                      onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                    />
                  ) : (
                    <div style={styles.value}>{profile?.storeCountry || "Not provided"}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {editMode && (
              <div style={styles.actionButtons}>
                <button
                  style={styles.cancelButton}
                  onClick={handleCancel}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#e2e8f0";
                    e.currentTarget.style.color = "#475569";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#f1f5f9";
                    e.currentTarget.style.color = "#64748b";
                  }}
                >
                  <span>✖️</span>
                  <span>Cancel</span>
                </button>
                <button
                  style={styles.saveButton}
                  onClick={handleSave}
                  disabled={loading}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 15px 20px -3px rgba(16, 185, 129, 0.4)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(16, 185, 129, 0.3)";
                  }}
                >
                  <span>💾</span>
                  <span>{loading ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

/* --------------------------- ADMIN NAVBAR -------------------------- */
function AdminNavbar({ onLogout }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const styles = {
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
  };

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
  const linkStyle = {
    padding: "10px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "15px",
    transition: "all 0.2s",
    cursor: "pointer",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    background: active
      ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      : "transparent",
    color: active ? "#fff" : "#4a5568",
    fontWeight: active ? "600" : "500",
    boxShadow: active ? "0 2px 8px rgba(102, 126, 234, 0.3)" : "none",
  };

  return <Link to={to} style={linkStyle}>{children}</Link>;
}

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