import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Phone,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Wheat,
  Leaf,
  CloudSun,
  ShieldCheck,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import { loginUser } from "../../services/api/api";
import { saveAuthSession } from "../../services/storage/authStorage";

import "./Login.css";

/* =====================================================
   LOGIN PAGE
   Warm terracotta design — two-panel layout
===================================================== */

const FEATURES = {
  hi: [
    { icon: "🌾", label: "फसल और मिट्टी की सलाह" },
    { icon: "🌤️", label: "मौसम की जानकारी" },
    { icon: "🤖", label: "AI किसान सहायक" },
    { icon: "📵", label: "बिना इंटरनेट भी काम करे" },
  ],
  en: [
    { icon: "🌾", label: "Crop & soil guidance" },
    { icon: "🌤️", label: "Weather advisory" },
    { icon: "🤖", label: "AI farmer assistant" },
    { icon: "📵", label: "Works offline too" },
  ],
};


function Login() {
  const navigate = useNavigate();

  const {
    language,
    setLanguage,
    t,
  } = useLanguage();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isHindi = language === "hi";
  const features = FEATURES[language] || FEATURES.hi;


  /* -------------------------------------------
     HANDLE LOGIN
  ------------------------------------------- */

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    if (!phone || !password) {
      setError(
        isHindi
          ? "मोबाइल नंबर और पासवर्ड भरें।"
          : "Please enter your mobile number and password."
      );
      return;
    }

    try {
      setLoading(true);

      const result = await loginUser(phone, password);

      if (!result.success || !result.data) {
        throw new Error(result.message || "Login failed");
      }

      saveAuthSession(result.data);
      navigate("/dashboard");

    } catch (err) {
      console.error("Login error:", err);
      setError(
        err.message ||
        (isHindi ? "लॉगिन नहीं हो सका।" : "Unable to login. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };


  /* -------------------------------------------
     RENDER
  ------------------------------------------- */

  return (
    <main className="login-page">

      {/* ====================================
          LEFT — Visual panel
      ==================================== */}

      <div className="login-visual">

        {/* Background image — placeholder gradient, can be replaced */}
        <img
          className="login-visual-image"
          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&auto=format&fit=crop&q=80"
          alt="Farmer in a golden wheat field"
          loading="lazy"
          onError={(e) => { e.target.style.display = "none"; }}
        />

        <div className="login-visual-content">

          <div className="login-visual-badge">
            <Leaf size={14} />
            {isHindi ? "किसान सहायक — आपका डिजिटल साथी" : "Kisan Sahayak — Your digital companion"}
          </div>

          <h1 className="login-visual-title">
            {isHindi
              ? "खेती को बेहतर\nबनाएं, आज से।"
              : "Better farming\nstarts today."}
          </h1>

          <p className="login-visual-subtitle">
            {isHindi
              ? "फसल, मिट्टी, मौसम, बीमारी और सरकारी योजनाओं की जानकारी — एक ही जगह।"
              : "Crop, soil, weather, disease and government scheme guidance — all in one place."}
          </p>

          <div className="login-visual-features">
            {features.map((f, i) => (
              <div key={i} className="login-visual-feature">
                <div className="login-visual-feature-icon">{f.icon}</div>
                {f.label}
              </div>
            ))}
          </div>

        </div>
      </div>


      {/* ====================================
          RIGHT — Form panel
      ==================================== */}

      <div className="login-form-panel">
        <div className="login-form-inner">

          {/* Brand */}
          <div className="login-brand">
            <div className="login-brand-icon">🌾</div>
            <span className="login-brand-name">
              {isHindi ? "किसान सहायक" : "Kisan Sahayak"}
            </span>
          </div>

          {/* Title */}
          <div className="login-header">
            <h1 className="login-title">
              {isHindi ? "स्वागत है!" : "Welcome back!"}
            </h1>
            <p className="login-subtitle">
              {isHindi
                ? "अपने खाते में लॉगिन करें"
                : "Sign in to your account to continue"}
            </p>
          </div>

          {/* Language toggle */}
          <div className="login-language-toggle">
            <button
              type="button"
              className={`login-lang-btn ${language === "hi" ? "active" : ""}`}
              onClick={() => setLanguage("hi")}
            >
              हिंदी
            </button>
            <button
              type="button"
              className={`login-lang-btn ${language === "en" ? "active" : ""}`}
              onClick={() => setLanguage("en")}
            >
              English
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="login-form" noValidate>

            {/* Phone */}
            <div className="login-form-group">
              <label htmlFor="phone" className="login-form-label">
                {isHindi ? "मोबाइल नंबर" : "Mobile Number"}
              </label>

              <div className="login-input-wrapper">
                <span className="login-input-icon">
                  <Phone size={17} />
                </span>

                <input
                  id="phone"
                  type="tel"
                  className="login-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={
                    isHindi
                      ? "मोबाइल नंबर दर्ज करें"
                      : "Enter mobile number"
                  }
                  autoComplete="tel"
                  inputMode="numeric"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password */}
            <div className="login-form-group">
              <label htmlFor="password" className="login-form-label">
                {isHindi ? "पासवर्ड" : "Password"}
              </label>

              <div className="login-input-wrapper">
                <span className="login-input-icon">
                  <Lock size={17} />
                </span>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="login-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    isHindi ? "पासवर्ड दर्ज करें" : "Enter password"
                  }
                  autoComplete="current-password"
                  disabled={loading}
                />

                <button
                  type="button"
                  className="login-input-right-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="login-error" role="alert">
                <AlertCircle size={16} className="login-error-icon" />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="login-spinner" />
                  {isHindi ? "लॉगिन हो रहा है..." : "Signing in..."}
                </>
              ) : (
                isHindi ? "लॉगिन करें" : "Sign in"
              )}
            </button>

          </form>

          {/* Signup link */}
          <p className="login-footer-text">
            {isHindi
              ? "नया खाता नहीं है? "
              : "Don't have an account? "}
            <Link to="/signup" className="login-footer-link">
              {isHindi ? "अभी रजिस्टर करें" : "Create account"}
            </Link>
          </p>

        </div>
      </div>

    </main>
  );
}


export default Login;