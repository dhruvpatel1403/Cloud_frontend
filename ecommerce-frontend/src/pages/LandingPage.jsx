import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function LandingPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/products`);
      
      if (!res.ok) throw new Error("Failed to fetch products");
      
      const data = await res.json();
      // API returns {items: [], count: number} structure
      // Take only first 4 products for the landing page
      const productItems = data.items || [];
      setProducts(productItems.slice(0, 4));
    } catch (err) {
      console.error("Error fetching products:", err);
      // Fallback to empty array if fetch fails
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #0a0a0a;
          color: #ffffff;
          overflow-x: hidden;
        }

        /* NAVBAR */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 80px;
          background: rgba(10, 10, 10, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          position: sticky;
          top: 0;
          z-index: 100;
          animation: slideDown 0.8s ease-out;
        }

        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .navbar h1 {
          font-size: 32px;
          font-weight: 700;
          letter-spacing: -1px;
          background: linear-gradient(135deg, #00ff87 0%, #60efff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-links {
          display: flex;
          gap: 48px;
        }

        .nav-links a {
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.7);
          position: relative;
          transition: all 0.3s ease;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .nav-links a::before {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #00ff87, #60efff);
          transition: width 0.3s ease;
        }

        .nav-links a:hover {
          color: #ffffff;
        }

        .nav-links a:hover::before {
          width: 100%;
        }

        /* HERO */
        .hero {
          min-height: 90vh;
          display: flex;
          align-items: center;
          padding: 120px 80px;
          background: radial-gradient(circle at 20% 50%, rgba(0, 255, 135, 0.15) 0%, transparent 50%),
                      radial-gradient(circle at 80% 80%, rgba(96, 239, 255, 0.15) 0%, transparent 50%),
                      #0a0a0a;
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            linear-gradient(90deg, rgba(0, 255, 135, 0.03) 1px, transparent 1px),
            linear-gradient(0deg, rgba(0, 255, 135, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: gridMove 20s linear infinite;
          pointer-events: none;
        }

        @keyframes gridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }

        .hero-content {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-text {
          animation: fadeInUp 1s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-badge {
          display: inline-block;
          padding: 8px 20px;
          background: rgba(0, 255, 135, 0.1);
          border: 1px solid rgba(0, 255, 135, 0.3);
          border-radius: 50px;
          font-size: 13px;
          font-weight: 500;
          color: #00ff87;
          margin-bottom: 24px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .hero-text h2 {
          font-size: 72px;
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 24px;
          letter-spacing: -2px;
        }

        .hero-text h2 .gradient-text {
          background: linear-gradient(135deg, #00ff87 0%, #60efff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-text p {
          font-size: 18px;
          color: rgba(255, 255, 255, 0.6);
          line-height: 1.8;
          margin-bottom: 40px;
          max-width: 500px;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
        }

        .btn-primary {
          padding: 18px 40px;
          font-size: 16px;
          font-weight: 600;
          background: linear-gradient(135deg, #00ff87 0%, #60efff 100%);
          color: #0a0a0a;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 20px 40px rgba(0, 255, 135, 0.3);
        }

        .btn-secondary {
          padding: 18px 40px;
          font-size: 16px;
          font-weight: 600;
          background: transparent;
          color: #ffffff;
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .btn-secondary:hover {
          border-color: #00ff87;
          background: rgba(0, 255, 135, 0.1);
        }

        .hero-image {
          position: relative;
          animation: fadeInUp 1s ease-out 0.2s both;
        }

        .hero-image-wrapper {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .hero-image-wrapper::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(0, 255, 135, 0.2), rgba(96, 239, 255, 0.2));
          opacity: 0;
          transition: opacity 0.5s ease;
          z-index: 1;
        }

        .hero-image-wrapper:hover::before {
          opacity: 1;
        }

        .hero-image img {
          width: 100%;
          height: auto;
          display: block;
          transition: transform 0.5s ease;
        }

        .hero-image-wrapper:hover img {
          transform: scale(1.05);
        }

        /* FEATURES */
        .features {
          padding: 120px 80px;
          background: #0f0f0f;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .section-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .section-tag {
          display: inline-block;
          padding: 8px 20px;
          background: rgba(96, 239, 255, 0.1);
          border: 1px solid rgba(96, 239, 255, 0.3);
          border-radius: 50px;
          font-size: 13px;
          font-weight: 500;
          color: #60efff;
          margin-bottom: 16px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .section-title {
          font-size: 56px;
          font-weight: 700;
          margin-bottom: 16px;
          letter-spacing: -1px;
        }

        .section-subtitle {
          font-size: 18px;
          color: rgba(255, 255, 255, 0.5);
          max-width: 600px;
          margin: 0 auto;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .feature-box {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%);
          padding: 48px 40px;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .feature-box::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(0, 255, 135, 0.1), rgba(96, 239, 255, 0.1));
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .feature-box:hover {
          transform: translateY(-8px);
          border-color: rgba(0, 255, 135, 0.3);
          box-shadow: 0 20px 60px rgba(0, 255, 135, 0.1);
        }

        .feature-box:hover::before {
          opacity: 1;
        }

        .feature-number {
          font-size: 48px;
          font-weight: 700;
          background: linear-gradient(135deg, #00ff87 0%, #60efff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 24px;
          position: relative;
          z-index: 1;
        }

        .feature-box h4 {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 12px;
          color: #ffffff;
          position: relative;
          z-index: 1;
        }

        .feature-box p {
          font-size: 15px;
          color: rgba(255, 255, 255, 0.6);
          line-height: 1.6;
          position: relative;
          z-index: 1;
        }

        /* PRODUCTS */
        .products {
          padding: 120px 80px;
          background: #0a0a0a;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .product-card {
          background: #0f0f0f;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.4s ease;
          cursor: pointer;
        }

        .product-card:hover {
          transform: translateY(-12px);
          border-color: rgba(0, 255, 135, 0.5);
          box-shadow: 0 30px 60px rgba(0, 255, 135, 0.15);
        }

        .product-image {
          position: relative;
          overflow: hidden;
          aspect-ratio: 1;
          background: #1a1a1a;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover .product-image img {
          transform: scale(1.1);
        }

        .product-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          padding: 6px 16px;
          background: rgba(0, 255, 135, 0.9);
          color: #0a0a0a;
          font-size: 12px;
          font-weight: 600;
          border-radius: 50px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .product-info {
          padding: 24px;
        }

        .product-category {
          font-size: 12px;
          color: #60efff;
          font-weight: 500;
          margin-bottom: 8px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .product-info h4 {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 12px;
          color: #ffffff;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .product-price {
          font-size: 28px;
          font-weight: 700;
          background: linear-gradient(135deg, #00ff87 0%, #60efff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 16px;
        }

        .product-info button {
          width: 100%;
          padding: 12px;
          background: rgba(255, 255, 255, 0.05);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .product-info button:hover {
          background: linear-gradient(135deg, #00ff87 0%, #60efff 100%);
          color: #0a0a0a;
          border-color: transparent;
        }

        .product-info button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          background: rgba(255, 255, 255, 0.02);
        }

        .product-info button:disabled:hover {
          background: rgba(255, 255, 255, 0.02);
          color: #ffffff;
          transform: none;
        }

        .loading-state {
          text-align: center;
          padding: 60px 20px;
          color: rgba(255, 255, 255, 0.5);
          font-size: 18px;
        }

        .empty-state {
          text-align: center;
          padding: 60px 20px;
        }

        .empty-state-icon {
          font-size: 64px;
          margin-bottom: 20px;
          opacity: 0.5;
        }

        .empty-state-text {
          color: rgba(255, 255, 255, 0.5);
          font-size: 18px;
        }

        .image-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
          background: #1a1a1a;
        }

        /* CONTACT */
        .contact {
          padding: 120px 80px;
          background: #0f0f0f;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .contact-wrapper {
          max-width: 800px;
          margin: 0 auto;
        }

        .contact-form {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%);
          padding: 60px;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 24px;
        }

        .contact-form input,
        .contact-form textarea {
          width: 100%;
          padding: 18px 24px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: #ffffff;
          font-size: 15px;
          font-family: 'Space Grotesk', sans-serif;
          transition: all 0.3s ease;
        }

        .contact-form input::placeholder,
        .contact-form textarea::placeholder {
          color: rgba(255, 255, 255, 0.3);
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          outline: none;
          border-color: #00ff87;
          background: rgba(0, 255, 135, 0.05);
        }

        .contact-form textarea {
          grid-column: 1 / -1;
          resize: vertical;
          min-height: 150px;
        }

        .contact-form button {
          width: 100%;
          padding: 20px;
          background: linear-gradient(135deg, #00ff87 0%, #60efff 100%);
          color: #0a0a0a;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .contact-form button:hover {
          transform: translateY(-3px);
          box-shadow: 0 20px 40px rgba(0, 255, 135, 0.3);
        }

        /* FOOTER */
        footer {
          padding: 60px 80px;
          background: #0a0a0a;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-logo {
          font-size: 28px;
          font-weight: 700;
          background: linear-gradient(135deg, #00ff87 0%, #60efff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-text {
          color: rgba(255, 255, 255, 0.4);
          font-size: 14px;
        }

        /* RESPONSIVE */
        @media (max-width: 1200px) {
          .hero-content {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .hero-text h2 {
            font-size: 56px;
          }

          .product-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .feature-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .navbar {
            padding: 20px 30px;
          }

          .nav-links {
            gap: 24px;
          }

          .hero {
            padding: 80px 30px;
          }

          .hero-text h2 {
            font-size: 40px;
          }

          .features,
          .products,
          .contact {
            padding: 80px 30px;
          }

          .section-title {
            font-size: 40px;
          }

          .product-grid {
            grid-template-columns: 1fr;
          }

          .form-grid {
            grid-template-columns: 1fr;
          }

          .contact-form {
            padding: 40px 30px;
          }

          footer {
            padding: 40px 30px;
          }

          .footer-content {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="navbar">
        <h1>ShopEase</h1>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">Premium Shopping</span>
            <h2>
              Your One-Stop <br />
              <span className="gradient-text">Shopping Destination</span>
            </h2>
            <p>
              Discover premium products at unbeatable prices. Experience fast delivery, 
              secure checkout, and a seamless shopping journey designed for you.
            </p>
            <div className="hero-buttons">
              <Link to="/register">
                <button className="btn-primary">Start Shopping</button>
              </Link>
              <button className="btn-secondary">Learn More</button>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-wrapper">
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8" alt="Shopping" />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="features">
        <div className="section-header">
          <span className="section-tag">Why Choose Us</span>
          <h3 className="section-title">Built for Excellence</h3>
          <p className="section-subtitle">
            Every aspect of our service is designed to provide you with the best shopping experience possible
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-box">
            <div className="feature-number">01</div>
            <h4>Fast Delivery</h4>
            <p>Quick and safe delivery to your doorstep. Track your orders in real-time with our advanced logistics system.</p>
          </div>

          <div className="feature-box">
            <div className="feature-number">02</div>
            <h4>Best Prices</h4>
            <p>Exclusive discounts and competitive pricing. We guarantee you'll find the best deals on quality products.</p>
          </div>

          <div className="feature-box">
            <div className="feature-number">03</div>
            <h4>Secure Payments</h4>
            <p>Trusted and encrypted payment gateways. Your financial information is always protected with bank-grade security.</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="products">
        <div className="section-header">
          <span className="section-tag">Shop Now</span>
          <h3 className="section-title">Featured Products</h3>
          <p className="section-subtitle">
            Handpicked selection of our most popular items, curated just for you
          </p>
        </div>

        {loading ? (
          <div className="loading-state">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <p className="empty-state-text">No products available at the moment</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product.productId}>
                <div className="product-image">
                  {product.imageUrl ? (
                    <img 
                      src={product.imageUrl} 
                      alt={product.title}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = '<div class="image-placeholder">📦</div>';
                      }}
                    />
                  ) : (
                    <div className="image-placeholder">📦</div>
                  )}
                  {product.stock === 0 ? (
                    <span className="product-badge" style={{background: 'rgba(239, 68, 68, 0.9)'}}>Out of Stock</span>
                  ) : product.stock <= 10 ? (
                    <span className="product-badge" style={{background: 'rgba(245, 158, 11, 0.9)'}}>Only {product.stock} Left</span>
                  ) : (
                    <span className="product-badge">In Stock</span>
                  )}
                </div>
                <div className="product-info">
                  <div className="product-category">{product.category || "General"} {product.brand && `• ${product.brand}`}</div>
                  <h4>{product.title}</h4>
                  <div className="product-price">${Number(product.price).toFixed(2)}</div>
                  <Link to="/register" style={{textDecoration: 'none'}}>
                    <button disabled={product.stock === 0}>
                      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="section-header">
          <span className="section-tag">Get in Touch</span>
          <h3 className="section-title">Contact Us</h3>
          <p className="section-subtitle">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-form">
            <div className="form-grid">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <textarea placeholder="Your Message" rows="6"></textarea>
            </div>
            <button>Send Message</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <div className="footer-logo">ShopEase</div>
          <div className="footer-text">© 2025 ShopEase. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}