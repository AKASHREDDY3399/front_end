import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

export default function LoginPage() {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupAge, setSignupAge] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [tab, setTab] = useState("login");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginEmail.toLowerCase().includes("admin")) {
      navigate("/admin-dashboard");
    } else {
      navigate("/user-dashboard");
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    // Redirect to user dashboard after signup
    navigate("/admin-dashboard");
  };

  return (
    <div className="login-page">
      {/* Header */}
      <header className="header">
        <button onClick={() => navigate("/")} className="back-btn">
          ← Back to Home
        </button>
      </header>

      {/* Main Content */}
      <div className="main-content">
        <div className="content-grid">
          {/* Left Side */}
          <div className="left-side">
            <div className="brand">
              <span className="logo">🌿</span>
              <span className="brand-name">NutriBalance</span>
            </div>
            <h1>Start Your Journey to Better Health</h1>
            <p>
              Join thousands of families tracking nutrition and building healthier habits for their children.
            </p>

            <ul className="features">
              <li>
                <span className="icon">✓</span> Track Daily Nutrition
              </li>
              <li>
                <span className="icon">✓</span> Detect Deficiencies Early
              </li>
              <li>
                <span className="icon">✓</span> Personalized Recommendations
              </li>
            </ul>
          </div>

          {/* Right Side */}
          <div className="right-side">
            <div className="form-container">
              <div className="mobile-brand">
                <span className="logo">🌿</span>
                <span className="brand-name">NutriBalance</span>
              </div>

              {/* Tabs */}
              <div className="tabs">
                <button
                  className={tab === "login" ? "active" : ""}
                  onClick={() => setTab("login")}
                >
                  Login
                </button>
                <button
                  className={tab === "signup" ? "active" : ""}
                  onClick={() => setTab("signup")}
                >
                  Sign Up
                </button>
              </div>

              {/* Login Form */}
              {tab === "login" && (
                <form onSubmit={handleLogin} className="form">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />

                  <label>Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />

                  <div className="options">
                    <label className="checkbox">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      Remember me
                    </label>
                    <a href="#" className="link">
                      Forgot password?
                    </a>
                  </div>

                  <button type="submit" className="primary-btn">
                    Sign In
                  </button>
                  <p className="demo-note">
                    Demo: Use "admin@nutribalance.com" for admin access
                  </p>
                </form>
              )}

              {/* Signup Form */}
              {tab === "signup" && (
                <form onSubmit={handleSignup} className="form">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    required
                  />

                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    required
                  />

                  <label>Child's Age</label>
                  <input
                    type="number"
                    placeholder="e.g., 14"
                    value={signupAge}
                    onChange={(e) => setSignupAge(e.target.value)}
                    required
                  />

                  <label>Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    required
                  />

                  <label className="checkbox">
                    <input type="checkbox" required /> I agree to the Terms of
                    Service and Privacy Policy
                  </label>

                  <button type="submit" className="primary-btn">
                    Create Account
                  </button>
                </form>
              )}

              {/* Social Logins */}
              <div className="social-login">
                <div className="divider">Or continue with</div>
                <div className="social-buttons">
                  <button className="social-btn google">🔵 Google</button>
                  <button className="social-btn github">⚫ GitHub</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
