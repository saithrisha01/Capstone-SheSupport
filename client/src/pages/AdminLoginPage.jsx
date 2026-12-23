
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://capstone-shesupport.onrender.com/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid email or password."
        );
      }

      if (!data.token) {
        throw new Error(
          "Login token was not received from the server."
        );
      }

      localStorage.setItem("adminToken", data.token);

      navigate("/admin-dashboard");

    } catch (err) {
      console.error("Admin Login Error:", err);

      setError(
        err.message || "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-shell">

      <Link to="/" className="admin-login-back">
        ← Back to Home
      </Link>

      <div className="admin-login-card">

        <div className="admin-login-icon">
          🔐
        </div>

        <p className="admin-login-label">
          ADMINISTRATION
        </p>

        <h1>Welcome Back</h1>

        <p className="admin-login-description">
          Sign in to manage SheSupport resources.
        </p>

        <form
          onSubmit={handleLogin}
          className="admin-login-form"
        >

          <div className="admin-login-field">

            <label htmlFor="admin-email">
              Email Address
            </label>

            <input
              id="admin-email"
              type="email"
              placeholder="Enter your admin email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
            />

          </div>

          <div className="admin-login-field">

            <label htmlFor="admin-password">
              Password
            </label>

            <input
              id="admin-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />

          </div>

          {error && (
            <p className="admin-login-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading
              ? "Signing in..."
              : "Login to Dashboard →"}
          </button>

        </form>

        <div className="admin-login-divider"></div>

        <p className="admin-login-footer">
          SheSupport Admin Portal
        </p>

      </div>

    </div>
  );
}

export default AdminLoginPage;
