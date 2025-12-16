import { useEffect, useState } from "react";
import Navbar from "../components/NavBar";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [placingOrder, setPlacingOrder] = useState(false);

  const token = localStorage.getItem("idToken");

  /* ------------------------- LOAD CART ------------------------- */
  const loadCart = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCartItems(data.cart || []);
    } catch (err) {
      console.error("Failed to load cart", err);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  /* ------------------------- UPDATE QUANTITY ------------------------- */
  const handleUpdateQuantity = async (productId, quantity) => {
    if (quantity <= 0) return;
    try {
      setUpdatingId(productId);
      await fetch(`${import.meta.env.VITE_API_URL}/cart/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, quantity }),
      });
      await loadCart();
    } catch (err) {
      console.error("Failed to update quantity", err);
    } finally {
      setUpdatingId(null);
    }
  };

  /* ------------------------- DELETE ITEM ------------------------- */
  const handleDeleteItem = async (productId) => {
    try {
      setUpdatingId(productId);
      await fetch(`${import.meta.env.VITE_API_URL}/cart/delete`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });
      await loadCart();
    } catch (err) {
      console.error("Failed to delete item", err);
    } finally {
      setUpdatingId(null);
    }
  };

  /* ------------------------- PLACE ORDER ------------------------- */
  const handlePlaceOrder = async () => {
    if (!cartItems.length) return alert("Cart is empty");
    try {
      setPlacingOrder(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/order`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      alert("Order placed successfully ✅");
      setCartItems([]);
    } catch (err) {
      console.error("Failed to place order", err);
      alert("Failed to place order");
    } finally {
      setPlacingOrder(false);
    }
  };

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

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
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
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
    contentGrid: {
      display: "grid",
      gridTemplateColumns: "1fr",
      gap: "24px",
    },
    cartItemsSection: {
      background: "white",
      borderRadius: "16px",
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
      padding: "32px",
      border: "1px solid #e2e8f0",
    },
    sectionTitle: {
      fontSize: "20px",
      fontWeight: "700",
      color: "#1e293b",
      marginBottom: "24px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    cartItem: {
      display: "flex",
      gap: "20px",
      padding: "20px",
      borderRadius: "12px",
      background: "#f8fafc",
      marginBottom: "16px",
      transition: "all 0.2s",
      border: "1px solid #e2e8f0",
    },
    itemImage: {
      width: "100px",
      height: "100px",
      objectFit: "cover",
      borderRadius: "8px",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    },
    itemDetails: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    itemHeader: {
      marginBottom: "8px",
    },
    itemTitle: {
      fontSize: "18px",
      fontWeight: "600",
      color: "#0f172a",
      marginBottom: "4px",
    },
    itemBrand: {
      fontSize: "14px",
      color: "#64748b",
    },
    itemPrice: {
      fontSize: "20px",
      fontWeight: "700",
      color: "#4f46e5",
      marginBottom: "12px",
    },
    itemActions: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      flexWrap: "wrap",
    },
    quantityControl: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      background: "white",
      padding: "8px 12px",
      borderRadius: "8px",
      border: "1px solid #e2e8f0",
    },
    quantityButton: {
      width: "32px",
      height: "32px",
      borderRadius: "6px",
      border: "none",
      background: "#4f46e5",
      color: "white",
      fontSize: "18px",
      fontWeight: "700",
      cursor: "pointer",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    quantityDisplay: {
      minWidth: "40px",
      textAlign: "center",
      fontSize: "16px",
      fontWeight: "600",
      color: "#0f172a",
    },
    deleteButton: {
      padding: "10px 20px",
      borderRadius: "8px",
      border: "none",
      background: "#ef4444",
      color: "white",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.2s",
      fontSize: "14px",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },
    itemTotal: {
      textAlign: "right",
    },
    itemTotalLabel: {
      fontSize: "12px",
      color: "#64748b",
      marginBottom: "4px",
    },
    itemTotalAmount: {
      fontSize: "24px",
      fontWeight: "700",
      color: "#0f172a",
    },
    summaryCard: {
      background: "white",
      borderRadius: "16px",
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
      padding: "32px",
      border: "1px solid #e2e8f0",
      position: "sticky",
      top: "20px",
    },
    summaryTitle: {
      fontSize: "20px",
      fontWeight: "700",
      color: "#1e293b",
      marginBottom: "24px",
    },
    summaryRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "16px",
      fontSize: "16px",
    },
    summaryLabel: {
      color: "#64748b",
    },
    summaryValue: {
      fontWeight: "600",
      color: "#0f172a",
    },
    summaryDivider: {
      height: "1px",
      background: "#e2e8f0",
      margin: "20px 0",
    },
    summaryTotal: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "24px",
    },
    summaryTotalLabel: {
      fontSize: "18px",
      fontWeight: "700",
      color: "#0f172a",
    },
    summaryTotalAmount: {
      fontSize: "32px",
      fontWeight: "700",
      color: "#4f46e5",
    },
    checkoutButton: {
      width: "100%",
      padding: "16px",
      borderRadius: "12px",
      border: "none",
      background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      color: "white",
      fontSize: "16px",
      fontWeight: "700",
      cursor: "pointer",
      transition: "all 0.2s",
      boxShadow: "0 10px 15px -3px rgba(16, 185, 129, 0.3)",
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
            <p style={styles.loadingText}>Loading your cart...</p>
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

  if (!cartItems.length) {
    return (
      <div style={styles.container}>
        <Navbar />
        <div style={styles.maxWidth}>
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🛒</div>
            <h2 style={styles.emptyTitle}>Your cart is empty</h2>
            <p style={styles.emptyText}>Add some items to get started!</p>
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
            <span style={{ fontSize: "32px" }}>🛒</span>
            <h1 style={styles.title}>Shopping Cart</h1>
          </div>
          <p style={styles.subtitle}>
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <div style={styles.contentGrid}>
          <div style={styles.cartItemsSection}>
            <h2 style={styles.sectionTitle}>
              <span>📦</span>
              Cart Items
            </h2>
            {cartItems.map((item) => {
              const product = item.product || {};
              const total = (product.price || 0) * item.quantity;
              const isUpdating = updatingId === item.productId;

              return (
                <div
                  key={item.productId}
                  style={styles.cartItem}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#f1f5f9";
                    e.currentTarget.style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#f8fafc";
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    style={styles.itemImage}
                  />
                  <div style={styles.itemDetails}>
                    <div>
                      <div style={styles.itemHeader}>
                        <div style={styles.itemTitle}>{product.title}</div>
                        <div style={styles.itemBrand}>{product.brand}</div>
                      </div>
                      <div style={styles.itemPrice}>${product.price}</div>
                    </div>
                    <div style={styles.itemActions}>
                      <div style={styles.quantityControl}>
                        <button
                          style={styles.quantityButton}
                          disabled={isUpdating || item.quantity <= 1}
                          onClick={() =>
                            handleUpdateQuantity(item.productId, item.quantity - 1)
                          }
                          onMouseEnter={(e) => {
                            if (!isUpdating && item.quantity > 1) {
                              e.currentTarget.style.background = "#4338ca";
                              e.currentTarget.style.transform = "scale(1.1)";
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "#4f46e5";
                            e.currentTarget.style.transform = "scale(1)";
                          }}
                        >
                          −
                        </button>
                        <div style={styles.quantityDisplay}>{item.quantity}</div>
                        <button
                          style={styles.quantityButton}
                          disabled={isUpdating}
                          onClick={() =>
                            handleUpdateQuantity(item.productId, item.quantity + 1)
                          }
                          onMouseEnter={(e) => {
                            if (!isUpdating) {
                              e.currentTarget.style.background = "#4338ca";
                              e.currentTarget.style.transform = "scale(1.1)";
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "#4f46e5";
                            e.currentTarget.style.transform = "scale(1)";
                          }}
                        >
                          +
                        </button>
                      </div>
                      <button
                        style={{
                          ...styles.deleteButton,
                          opacity: isUpdating ? 0.6 : 1,
                          cursor: isUpdating ? "not-allowed" : "pointer",
                        }}
                        disabled={isUpdating}
                        onClick={() => handleDeleteItem(item.productId)}
                        onMouseEnter={(e) => {
                          if (!isUpdating) {
                            e.currentTarget.style.background = "#dc2626";
                            e.currentTarget.style.transform = "translateY(-2px)";
                            e.currentTarget.style.boxShadow = "0 6px 12px -2px rgba(239, 68, 68, 0.3)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "#ef4444";
                          e.currentTarget.style.transform = "translateY(0)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      >
                        <span>🗑️</span>
                        <span>{isUpdating ? "Removing..." : "Remove"}</span>
                      </button>
                    </div>
                  </div>
                  <div style={styles.itemTotal}>
                    <div style={styles.itemTotalLabel}>Subtotal</div>
                    <div style={styles.itemTotalAmount}>${total.toFixed(2)}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={styles.summaryCard}>
            <h2 style={styles.summaryTitle}>Order Summary</h2>
            <div style={styles.summaryRow}>
              <span style={styles.summaryLabel}>Subtotal</span>
              <span style={styles.summaryValue}>${cartTotal.toFixed(2)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span style={styles.summaryLabel}>Shipping</span>
              <span style={styles.summaryValue}>Free</span>
            </div>
            <div style={styles.summaryRow}>
              <span style={styles.summaryLabel}>Tax</span>
              <span style={styles.summaryValue}>Calculated at checkout</span>
            </div>
            <div style={styles.summaryDivider}></div>
            <div style={styles.summaryTotal}>
              <span style={styles.summaryTotalLabel}>Total</span>
              <span style={styles.summaryTotalAmount}>${cartTotal.toFixed(2)}</span>
            </div>
            <button
              style={{
                ...styles.checkoutButton,
                opacity: placingOrder ? 0.6 : 1,
                cursor: placingOrder ? "not-allowed" : "pointer",
              }}
              disabled={placingOrder}
              onClick={handlePlaceOrder}
              onMouseEnter={(e) => {
                if (!placingOrder) {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 15px 20px -3px rgba(16, 185, 129, 0.4)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(16, 185, 129, 0.3)";
              }}
            >
              {placingOrder ? "Processing..." : "Place Order 🚀"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;