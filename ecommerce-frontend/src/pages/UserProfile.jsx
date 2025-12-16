import { useEffect, useState } from "react";
import Navbar from "../components/NavBar.jsx"

export default function UserProfile() {
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // API base URL from environment variable
  const API_URL = import.meta.env.VITE_API_URL;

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
          address: form.address,
          city: form.city,
          state: form.state,
          zipCode: form.zipCode,
          country: form.country,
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
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #e0e7ff 100%)",
      padding: "48px 16px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    },
    maxWidth: {
      maxWidth: "1200px",
      margin: "0 auto",
    },
    loadingContainer: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "16px",
      minHeight: "60vh",
    },
    loadingDots: {
      display: "flex",
      gap: "12px",
    },
    dot: {
      width: "12px",
      height: "12px",
      backgroundColor: "#4f46e5",
      borderRadius: "50%",
      animation: "bounce 1.4s infinite ease-in-out",
    },
    loadingText: {
      color: "#64748b",
      fontWeight: "500",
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
      fontSize: "36px",
      fontWeight: "700",
      color: "#0f172a",
      margin: 0,
    },
    subtitle: {
      fontSize: "18px",
      color: "#64748b",
      margin: 0,
    },
    profileCard: {
      background: "white",
      borderRadius: "16px",
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
      padding: "32px",
      border: "1px solid #e2e8f0",
      marginBottom: "24px",
    },
    avatarHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      paddingBottom: "24px",
      borderBottom: "1px solid #e2e8f0",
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
      border: "4px solid #4f46e5",
      boxShadow: "0 8px 16px rgba(79, 70, 229, 0.3)",
    },
    avatarPlaceholder: {
      width: "100px",
      height: "100px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "40px",
      fontWeight: "700",
      color: "white",
      boxShadow: "0 8px 16px rgba(79, 70, 229, 0.3)",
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
      background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      color: "white",
      borderRadius: "20px",
      fontSize: "13px",
      fontWeight: "600",
      width: "fit-content",
      boxShadow: "0 4px 6px -1px rgba(16, 185, 129, 0.3)",
    },
    editButton: {
      padding: "12px 24px",
      background: "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)",
      color: "white",
      border: "none",
      borderRadius: "12px",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.2s",
      boxShadow: "0 4px 12px rgba(79, 70, 229, 0.3)",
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
      fontWeight: "500",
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
      fontWeight: "500",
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
    actionButtons: {
      display: "flex",
      gap: "12px",
      justifyContent: "flex-end",
      marginTop: "32px",
      paddingTop: "24px",
      borderTop: "1px solid #e2e8f0",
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

  if (loading) {
    return (
      <div style={styles.container}>
        <Navbar />
        <div style={styles.maxWidth}>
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
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <Navbar />
      <div style={styles.maxWidth}>
        <style>{`
          @keyframes slideIn {
            from { opacity: 0; transform: translateX(-10px); }
            to { opacity: 1; transform: translateX(0); }
          }
        `}</style>

        <div style={styles.header}>
          <div style={styles.headerTitle}>
            <span style={{ fontSize: "32px" }}>👤</span>
            <h1 style={styles.title}>My Profile</h1>
          </div>
          <p style={styles.subtitle}>
            {editMode ? "Update your personal information" : "View and manage your account details"}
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
                  {profile?.name ? profile.name.charAt(0).toUpperCase() : "U"}
                </div>
              )}
              <div style={styles.headerInfo}>
                <h2 style={styles.userName}>{profile?.name || "User"}</h2>
                <p style={styles.userEmail}>{profile?.email}</p>
                <span style={styles.roleBadge}>✓ Verified Customer</span>
              </div>
            </div>
            {!editMode && (
              <button
                style={styles.editButton}
                onClick={() => setEditMode(true)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 6px 16px rgba(79, 70, 229, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(79, 70, 229, 0.3)";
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
              <span>📋</span>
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
                    onFocus={(e) => e.currentTarget.style.borderColor = "#4f46e5"}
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
                    onFocus={(e) => e.currentTarget.style.borderColor = "#4f46e5"}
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
                    onFocus={(e) => e.currentTarget.style.borderColor = "#4f46e5"}
                    onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                  />
                ) : (
                  <div style={styles.value}>{profile?.avatar || "Not provided"}</div>
                )}
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>
              <span>📍</span>
              Shipping Address
            </h3>
            <div style={styles.fieldsGrid}>
              <div style={{...styles.field, gridColumn: "1 / -1"}}>
                <label style={styles.label}>Street Address</label>
                {editMode ? (
                  <input
                    name="address"
                    value={form.address || ""}
                    onChange={handleChange}
                    style={styles.input}
                    placeholder="123 Main Street, Apt 4B"
                    onFocus={(e) => e.currentTarget.style.borderColor = "#4f46e5"}
                    onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                  />
                ) : (
                  <div style={styles.value}>{profile?.address || "Not provided"}</div>
                )}
              </div>

              <div style={styles.field}>
                <label style={styles.label}>City</label>
                {editMode ? (
                  <input
                    name="city"
                    value={form.city || ""}
                    onChange={handleChange}
                    style={styles.input}
                    placeholder="City"
                    onFocus={(e) => e.currentTarget.style.borderColor = "#4f46e5"}
                    onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                  />
                ) : (
                  <div style={styles.value}>{profile?.city || "Not provided"}</div>
                )}
              </div>

              <div style={styles.field}>
                <label style={styles.label}>State/Province</label>
                {editMode ? (
                  <input
                    name="state"
                    value={form.state || ""}
                    onChange={handleChange}
                    style={styles.input}
                    placeholder="State"
                    onFocus={(e) => e.currentTarget.style.borderColor = "#4f46e5"}
                    onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                  />
                ) : (
                  <div style={styles.value}>{profile?.state || "Not provided"}</div>
                )}
              </div>

              <div style={styles.field}>
                <label style={styles.label}>ZIP Code</label>
                {editMode ? (
                  <input
                    name="zipCode"
                    value={form.zipCode || ""}
                    onChange={handleChange}
                    style={styles.input}
                    placeholder="12345"
                    onFocus={(e) => e.currentTarget.style.borderColor = "#4f46e5"}
                    onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                  />
                ) : (
                  <div style={styles.value}>{profile?.zipCode || "Not provided"}</div>
                )}
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Country</label>
                {editMode ? (
                  <input
                    name="country"
                    value={form.country || ""}
                    onChange={handleChange}
                    style={styles.input}
                    placeholder="Country"
                    onFocus={(e) => e.currentTarget.style.borderColor = "#4f46e5"}
                    onBlur={(e) => e.currentTarget.style.borderColor = "#e2e8f0"}
                  />
                ) : (
                  <div style={styles.value}>{profile?.country || "Not provided"}</div>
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
  );
}