import { useState, useEffect } from "react";
import { API } from "../services/api";

export default function ConfirmOTP() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Auto-fill email from sessionStorage if available
  useEffect(() => {
    const registeredEmail = sessionStorage.getItem('registeredEmail');
    if (registeredEmail) {
      setEmail(registeredEmail);
    }
  }, []);

  const handleConfirm = async (e) => {
    e.preventDefault();
    setMessage("");
    
    if (!email.trim()) return setMessage("Email is required");
    if (!code.trim()) return setMessage("OTP code is required");

    setLoading(true);

    try {
      const result = await API.post("/auth/confirm", { email, code });
      
      if (result.success) {
        setMessage(result.message || "Email verified successfully!");
        
        // Clear the stored email
        sessionStorage.removeItem('registeredEmail');
        
        // Redirect to login page after a short delay
        setTimeout(() => {
          window.location.href = "/login";
        }, 1500);
        
        return; // Exit early to prevent setLoading(false) before redirect
      } else {
        setMessage(result.message || "Verification failed");
        setLoading(false);
      }
    } catch (err) {
      setMessage(err.message || "Server unreachable");
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body, html, #root {
          height: 100%;
          width:100%;
        }

        .otp-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #06beb6 100%);
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .otp-card {
          width: 100%;
          max-width: 420px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.2);
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .otp-header {
          text-align: center;
          margin-bottom: 35px;
        }

        .otp-title {
          font-size: 30px;
          font-weight: 700;
          color: white;
          margin-bottom: 8px;
        }

        .otp-subtitle {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.8);
        }

        .form-group {
          margin-bottom: 24px;
        }

        .form-label {
          display: block;
          color: white;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .form-input {
          width: 100%;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 10px;
          color: white;
          font-size: 15px;
          outline: none;
          transition: all 0.3s ease;
        }

        .form-input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .form-input:focus {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.5);
          box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.2);
        }

        .otp-button {
          width: 100%;
          padding: 14px;
          background: white;
          color: #667eea;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 10px;
        }

        .otp-button:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.9);
          transform: scale(1.02);
        }

        .otp-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .message {
          margin-top: 20px;
          padding: 12px;
          border-radius: 10px;
          text-align: center;
          font-size: 14px;
          font-weight: 500;
          animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .message-success {
          background: rgba(34, 197, 94, 0.2);
          color: #d1fae5;
          border: 1px solid rgba(34, 197, 94, 0.3);
        }

        .message-error {
          background: rgba(239, 68, 68, 0.2);
          color: #fee2e2;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }
      `}</style>

      <div className="otp-container">
        <div className="otp-card">
          <div className="otp-header">
            <h2 className="otp-title">Verify Your Email</h2>
            <p className="otp-subtitle">Enter the code sent to your inbox</p>
          </div>

          <div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">OTP Code</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter OTP"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
              />
            </div>

            <button 
              type="button" 
              className="otp-button"
              onClick={handleConfirm}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify"}
            </button>
          </div>

          {message && (
            <div
              className={`message ${
                message.includes("success") || message.includes("verified")
                  ? "message-success"
                  : "message-error"
              }`}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </>
  );
}