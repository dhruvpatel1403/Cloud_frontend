import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../services/api";
import { Link } from "react-router-dom";
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Email and password are required ❌");
      return;
    }

    try {
      setIsLoading(true);

      // 🔥 API CALL
      const result = await API.post("/auth/login", { email, password });

      if (result?.error) {
        setMessage(result.error + " ❌");
        return;
      }

      // ✅ STORE AUTH DATA
      localStorage.setItem("accessToken", result.accessToken);
      localStorage.setItem("idToken", result.idToken);
      localStorage.setItem("refreshToken", result.refreshToken);
      localStorage.setItem("role", result.role);

      const expiresAt = Date.now() + result.expiresIn * 1000;
      localStorage.setItem("expiresAt", expiresAt.toString());

      setMessage("Login successful ✔");

      // ✅ ROLE-BASED REDIRECT
      setTimeout(() => {
        if (result.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      }, 500);

    } catch (err) {
      console.error(err);
      setMessage("Server error. Please try again ❌");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* 🔥 All your CSS kept exactly as-is */}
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

        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #06beb6 100%);
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .login-card {
          width: 100%;
          max-width: 420px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .login-header {
          text-align: center;
          margin-bottom: 35px;
        }

        .login-title {
          font-size: 32px;
          font-weight: 700;
          color: white;
          margin-bottom: 8px;
        }

        .login-subtitle {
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

        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          font-size: 14px;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          color: rgba(255, 255, 255, 0.9);
          cursor: pointer;
        }

        .checkbox-label input {
          margin-right: 8px;
          cursor: pointer;
        }

        .forgot-password {
          color: rgba(255, 255, 255, 0.9);
          background: none;
          border: none;
          cursor: pointer;
          font-size: 14px;
          text-decoration: none;
          transition: color 0.2s;
        }

        .forgot-password:hover {
          color: white;
          text-decoration: underline;
        }

        .login-button {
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
        }

        .login-button:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.9);
          transform: scale(1.02);
        }

        .login-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .message {
          margin-top: 20px;
          padding: 12px;
          border-radius: 10px;
          text-align: center;
          font-size: 14px;
          font-weight: 500;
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

        .signup-link {
          margin-top: 24px;
          text-align: center;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.8);
        }

        .signup-button {
          color: white;
          font-weight: 600;
          background: none;
          border: none;
          cursor: pointer;
          text-decoration: none;
        }

        .signup-button:hover {
          text-decoration: underline;
        }
      `}</style>

      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h2 className="login-title">Welcome Back</h2>
            <p className="login-subtitle">Sign in to continue</p>
          </div>

          <form onSubmit={handleLogin}>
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
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" />
                Remember me
              </label>
              <button type="button" className="forgot-password">
                Forgot password?
              </button>
            </div>

            <button type="submit" disabled={isLoading} className="login-button">
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {message && (
            <div
              className={`message ${
                message.includes("✔") ? "message-success" : "message-error"
              }`}
            >
              {message}
            </div>
          )}

          <div className="signup-link">
            Don't have an account?{" "}
            <Link to="/register">
  <button className="signup-button">Sign up</button>
</Link>


            
          </div>
        </div>
      </div>
    </>
  );
}
