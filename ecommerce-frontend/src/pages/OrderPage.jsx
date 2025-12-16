import { useEffect, useState } from "react";
import Navbar from "../components/NavBar";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const token = localStorage.getItem("idToken");

  /* ------------------------- LOAD ORDERS ------------------------- */
  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/order`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (err) {
      console.error("Failed to load orders", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  /* ------------------------- CANCEL ORDER ------------------------- */
  const handleCancelOrder = async (orderId) => {
    if (!confirm("Are you sure you want to cancel this order?")) return;
    try {
      setDeletingId(orderId);
      await fetch(`${import.meta.env.VITE_API_URL}/order/${orderId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      await loadOrders();
    } catch (err) {
      console.error("Failed to cancel order", err);
      alert("Failed to cancel order");
    } finally {
      setDeletingId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING":
        return { bg: "#fef3c7", text: "#92400e", border: "#fde68a" };
      case "COMPLETED":
        return { bg: "#d1fae5", text: "#065f46", border: "#a7f3d0" };
      case "CANCELLED":
        return { bg: "#fee2e2", text: "#991b1b", border: "#fecaca" };
      default:
        return { bg: "#f3f4f6", text: "#374151", border: "#e5e7eb" };
    }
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
    loadingContainer: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "16px",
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
    emptyState: {
      background: "white",
      borderRadius: "24px",
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      padding: "48px",
      textAlign: "center",
      border: "1px solid #e2e8f0",
    },
    emptyIcon: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "80px",
      height: "80px",
      background: "linear-gradient(135deg, #e0e7ff 0%, #ddd6fe 100%)",
      borderRadius: "50%",
      marginBottom: "24px",
      fontSize: "40px",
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
    orderCard: {
      background: "white",
      borderRadius: "16px",
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      overflow: "hidden",
      border: "1px solid #e2e8f0",
      marginBottom: "24px",
      transition: "all 0.3s ease",
    },
    orderHeader: {
      background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
      padding: "32px",
      color: "white",
    },
    orderHeaderContent: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      flexWrap: "wrap",
      gap: "24px",
      marginBottom: "16px",
    },
    orderInfo: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    orderIdRow: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    orderIdLabel: {
      fontSize: "14px",
      fontWeight: "500",
      opacity: 0.9,
    },
    orderId: {
      fontFamily: "monospace",
      fontSize: "18px",
      fontWeight: "700",
    },
    orderDate: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "14px",
      opacity: 0.9,
    },
    orderTotal: {
      textAlign: "right",
    },
    totalLabel: {
      fontSize: "14px",
      opacity: 0.9,
      marginBottom: "4px",
    },
    totalAmount: {
      fontSize: "32px",
      fontWeight: "700",
    },
    statusBadge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "8px 16px",
      borderRadius: "9999px",
      fontSize: "14px",
      fontWeight: "600",
      border: "1px solid",
    },
    orderBody: {
      padding: "32px",
    },
    sectionTitle: {
      fontSize: "18px",
      fontWeight: "700",
      color: "#1e293b",
      marginBottom: "16px",
    },
    itemsList: {
      display: "flex",
      flexDirection: "column",
      gap: "16px",
    },
    itemCard: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      padding: "16px",
      borderRadius: "12px",
      background: "#f8fafc",
      transition: "background 0.2s",
    },
    itemImage: {
      width: "80px",
      height: "80px",
      objectFit: "cover",
      borderRadius: "8px",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    },
    itemDetails: {
      flex: 1,
      minWidth: 0,
    },
    itemTitle: {
      fontWeight: "600",
      color: "#0f172a",
      marginBottom: "4px",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
    itemPrice: {
      color: "#64748b",
      fontSize: "14px",
    },
    itemTotal: {
      textAlign: "right",
    },
    itemTotalAmount: {
      fontSize: "20px",
      fontWeight: "700",
      color: "#0f172a",
    },
    cancelSection: {
      marginTop: "24px",
      paddingTop: "24px",
      borderTop: "1px solid #e2e8f0",
    },
    cancelButton: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "12px 24px",
      background: "#dc2626",
      color: "white",
      fontWeight: "600",
      borderRadius: "12px",
      border: "none",
      cursor: "pointer",
      boxShadow: "0 10px 15px -3px rgba(220, 38, 38, 0.3)",
      transition: "all 0.2s",
      fontSize: "14px",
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
            <p style={styles.loadingText}>Loading your orders...</p>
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

  if (!orders.length) {
    return (
      <div style={styles.container}>
        <Navbar />
        <div style={styles.maxWidth}>
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🛍️</div>
            <h2 style={styles.emptyTitle}>No orders yet</h2>
            <p style={styles.emptyText}>Start shopping to see your orders here!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <Navbar />
      <div style={styles.maxWidth}>
        <div style={styles.header}>
          <div style={styles.headerTitle}>
            <span style={{ fontSize: "32px" }}>📦</span>
            <h1 style={styles.title}>Your Orders</h1>
          </div>
          <p style={styles.subtitle}>Track and manage all your orders in one place</p>
        </div>

        <div>
          {orders.map((order) => {
            const orderTotal = order.items.reduce(
              (sum, item) => sum + (item.product?.price || 0) * item.quantity,
              0
            );
            const statusColors = getStatusColor(order.status);

            return (
              <div
                key={order.orderId}
                style={styles.orderCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={styles.orderHeader}>
                  <div style={styles.orderHeaderContent}>
                    <div style={styles.orderInfo}>
                      <div style={styles.orderIdRow}>
                        <span style={styles.orderIdLabel}>Order ID</span>
                        <span style={styles.orderId}>{order.orderId}</span>
                      </div>
                      <div style={styles.orderDate}>
                        <span>🕐</span>
                        <span>{new Date(order.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                    <div style={styles.orderTotal}>
                      <div style={styles.totalLabel}>Total Amount</div>
                      <div style={styles.totalAmount}>${orderTotal.toFixed(2)}</div>
                    </div>
                  </div>
                  <span
                    style={{
                      ...styles.statusBadge,
                      backgroundColor: statusColors.bg,
                      color: statusColors.text,
                      borderColor: statusColors.border,
                    }}
                  >
                    <span>{order.status === "PENDING" ? "⏳" : order.status === "COMPLETED" ? "✅" : "❌"}</span>
                    <span>{order.status}</span>
                  </span>
                </div>

                <div style={styles.orderBody}>
                  <h3 style={styles.sectionTitle}>Order Items</h3>
                  <div style={styles.itemsList}>
                    {order.items.map((item) => (
                      <div
                        key={item.productId}
                        style={styles.itemCard}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "#f1f5f9";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "#f8fafc";
                        }}
                      >
                        <img
                          src={item.product?.imageUrl}
                          alt={item.product?.title}
                          style={styles.itemImage}
                        />
                        <div style={styles.itemDetails}>
                          <div style={styles.itemTitle}>
                            {item.product?.title || "Unknown Product"}
                          </div>
                          <div style={styles.itemPrice}>
                            ${item.product?.price || 0} × {item.quantity}
                          </div>
                        </div>
                        <div style={styles.itemTotal}>
                          <div style={styles.itemTotalAmount}>
                            ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {order.status === "PENDING" && (
                    <div style={styles.cancelSection}>
                      <button
                        onClick={() => handleCancelOrder(order.orderId)}
                        disabled={deletingId === order.orderId}
                        style={{
                          ...styles.cancelButton,
                          opacity: deletingId === order.orderId ? 0.6 : 1,
                          cursor: deletingId === order.orderId ? "not-allowed" : "pointer",
                        }}
                        onMouseEnter={(e) => {
                          if (deletingId !== order.orderId) {
                            e.currentTarget.style.background = "#b91c1c";
                            e.currentTarget.style.transform = "translateY(-2px)";
                            e.currentTarget.style.boxShadow = "0 15px 20px -3px rgba(220, 38, 38, 0.4)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "#dc2626";
                          e.currentTarget.style.transform = "translateY(0)";
                          e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(220, 38, 38, 0.3)";
                        }}
                      >
                        <span>🗑️</span>
                        <span>{deletingId === order.orderId ? "Cancelling..." : "Cancel Order"}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;