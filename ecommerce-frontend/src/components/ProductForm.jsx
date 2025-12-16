import { useEffect, useState } from "react";
import { addProduct, updateProduct } from "../api/productApi";

const empty = {
  title: "",
  imageUrl: "",
  description: "",
  price: "",
  stock: "",
};

const ProductForm = ({ editing, onSuccess, onCancel }) => {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editing) {
      setForm({
        title: editing.title || "",
        imageUrl: editing.imageUrl || "",
        description: editing.description || "",
        price: editing.price ?? "",
        stock: editing.stock ?? "",
      });
    } else {
      setForm(empty);
    }
  }, [editing]);

  const handleSubmit = async () => {
    // Frontend validation (matches backend)
    if (
      !form.title ||
      !form.imageUrl ||
      !form.description ||
      form.price === "" ||
      form.stock === ""
    ) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);

    try {
      if (editing) {
        await updateProduct(editing.productId, form);
      } else {
        await addProduct(form);
      }

      setForm(empty);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error("Product submit failed:", err);
      alert("Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- STYLES (UNCHANGED) ---------------- */

  const containerStyle = {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '40px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '20px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  };

  const innerFormStyle = {
    background: 'white',
    padding: '30px',
    borderRadius: '15px',
  };

  const headingStyle = {
    margin: '0 0 30px 0',
    fontSize: '28px',
    fontWeight: '700',
    color: '#2d3748',
    textAlign: 'center',
    letterSpacing: '-0.5px',
  };

  const inputGroupStyle = { marginBottom: '20px' };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#4a5568',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    fontSize: '15px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: '100px',
    resize: 'vertical',
  };

  const buttonContainerStyle = {
    display: 'flex',
    gap: '12px',
    marginTop: '30px',
  };

  const primaryButtonStyle = {
    flex: 1,
    padding: '14px 24px',
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    borderRadius: '10px',
    cursor: loading ? 'not-allowed' : 'pointer',
    opacity: loading ? 0.7 : 1,
  };

  const secondaryButtonStyle = {
    flex: 1,
    padding: '14px 24px',
    fontSize: '16px',
    fontWeight: '600',
    color: '#4a5568',
    background: 'white',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    cursor: 'pointer',
  };

  return (
    <div style={containerStyle}>
      <div style={innerFormStyle}>
        <h3 style={headingStyle}>
          {editing ? "✏️ Edit Product" : "➕ Add New Product"}
        </h3>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Product Title</label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Image URL</label>
          <input
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={textareaStyle}
          />
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Price</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Stock</label>
            <input
              type="number"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              style={inputStyle}
            />
          </div>
        </div>

        <div style={buttonContainerStyle}>
          <button
            type="button"
            onClick={handleSubmit}
            style={primaryButtonStyle}
            disabled={loading}
          >
            {loading
              ? "Saving..."
              : editing
              ? "Update Product"
              : "Add Product"}
          </button>

          <button
            type="button"
            onClick={onCancel || (() => setForm(empty))}
            style={secondaryButtonStyle}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
