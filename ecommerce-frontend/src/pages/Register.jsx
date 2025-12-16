import { useState } from "react";
import { API } from "../services/api"; // use your api service

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("users");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    // Basic validations
    if (!email.trim()) return setMessage("Email is required ❌");
    if (!validateEmail(email)) return setMessage("Please enter a valid email ❌");
    if (!password.trim()) return setMessage("Password is required ❌");
    if (password.length < 6) return setMessage("Password must be at least 6 characters ❌");
    if (!role) return setMessage("Please select a role ❌");

    setLoading(true);

    try {
      // Using your API service with env variable
      const data = await API.post("/auth/register", { email, password, role });
      console.log("Registration response:", data.success,data);
      if (data.success) {
        setMessage(data.message || "User registered successfully. Please check your email for OTP to confirm.");
        
        // Store email in sessionStorage for the confirm page
        sessionStorage.setItem('registeredEmail', email);
        
        // Redirect to confirm page after a short delay
        setTimeout(() => {
          window.location.href = "/confirm";
        }, 1500);
      } else {
        setMessage(data.message || "Registration failed ❌");
      }
    } catch (err) {
      setMessage(err.message || "Server unreachable ❌");
    }

    setLoading(false);
  };

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body, html, #root { height: 100%; width: 100%; }

        .register-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: linear-gradient(135deg,#06beb6,#764ba2,#667eea);
          font-family: Arial, sans-serif;
        }

        .register-card {
          width: 100%;
          max-width: 450px;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          padding: 40px;
          color: white;
          border: 1px solid rgba(255,255,255,0.2);
        }

        h2 { text-align: center; font-size: 32px; margin-bottom: 10px; }
        .register-subtitle { text-align: center; opacity: 0.8; margin-bottom: 25px; }

        .form-group { margin-bottom: 20px; }
        .input-label { display: block; margin-bottom: 8px; font-size: 14px; }

        .input-field, .select-field {
          width: 100%;
          padding: 14px;
          border-radius: 10px;
          background: rgba(255,255,255,0.2);
          border: 1px solid rgba(255,255,255,0.3);
          color: white;
          outline: none;
        }

        .select-field {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 10px center;
          background-size: 20px;
          padding-right: 40px;
        }

        .select-field option {
          background: #764ba2;
          color: white;
          padding: 10px;
        }

        .input-field::placeholder { color: rgba(255,255,255,0.6); }

        .register-button {
          width: 100%;
          padding: 14px;
          margin-top: 10px;
          border-radius: 10px;
          border: none;
          background: white;
          color: #764ba2;
          font-weight: 600;
          cursor: pointer;
        }

        .register-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .message-box {
          margin-top: 20px;
          padding: 12px;
          text-align: center;
          border-radius: 10px;
          font-size: 14px;
          animation: fadeIn 0.3s ease;
        }

        .success { background: rgba(34,197,94,0.25); border: 1px solid rgba(34,197,94,0.4); }
        .error { background: rgba(239,68,68,0.25); border: 1px solid rgba(239,68,68,0.4); }

        .login-link-container {
          margin-top: 25px;
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.2);
        }

        .login-text {
          opacity: 0.8;
          font-size: 14px;
          margin-right: 8px;
        }

        .login-link {
          color: white;
          font-weight: 600;
          text-decoration: none;
          font-size: 14px;
          transition: opacity 0.2s;
        }

        .login-link:hover {
          opacity: 0.8;
          text-decoration: underline;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="register-container">
        <div className="register-card">

          <h2>Create Account</h2>
          <p className="register-subtitle">Join us and start shopping</p>

          <div>
            <div className="form-group">
              <label className="input-label">Email</label>
              <input
                type="email"
                className="input-field"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="input-label">Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="input-label">Role</label>
              <select
                className="select-field"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button 
              type="button" 
              disabled={loading} 
              className="register-button"
              onClick={handleRegister}
            >
              {loading ? "Creating Account..." : "Register"}
            </button>
          </div>

          {message && (
            <div className={`message-box ${message.includes("successfully") || message.includes("✔") ? "success" : "error"}`}>
              {message}
            </div>
          )}

          <div className="login-link-container">
            <span className="login-text">Already have an account?</span>
            <a href="/login" className="login-link">Login here</a>
          </div>

        </div>
      </div>
    </>
  );
}