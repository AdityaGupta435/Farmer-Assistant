import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Phone,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
  Sprout,
  Globe,
  Users,
  ChevronDown,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import { saveAuthSession } from "../../services/storage/authStorage";

import "./Signup.css";

/* =====================================================
   API — register user
===================================================== */

const API_BASE = "http://localhost:5000/api";

const registerUser = async (data) => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || "Registration failed");
  }
  return json;
};


/* =====================================================
   LABEL MAPS
===================================================== */

const FARMER_TYPES = {
  hi: [
    { value: "farmer",           label: "साधारण किसान" },
    { value: "small_farmer",     label: "छोटे किसान (2 हेक्टेयर से कम)" },
    { value: "marginal_farmer",  label: "सीमांत किसान (1 हेक्टेयर से कम)" },
    { value: "sharecropper",     label: "बटाई किसान" },
    { value: "tenant_farmer",    label: "किरायेदार किसान" },
    { value: "loanee_farmer",    label: "ऋणी किसान" },
    { value: "farmer_group",     label: "किसान समूह" },
    { value: "fpo",              label: "FPO / किसान उत्पादक संगठन" },
    { value: "other",            label: "अन्य" },
  ],
  en: [
    { value: "farmer",           label: "General Farmer" },
    { value: "small_farmer",     label: "Small Farmer (< 2 hectares)" },
    { value: "marginal_farmer",  label: "Marginal Farmer (< 1 hectare)" },
    { value: "sharecropper",     label: "Sharecropper" },
    { value: "tenant_farmer",    label: "Tenant Farmer" },
    { value: "loanee_farmer",    label: "Loanee Farmer" },
    { value: "farmer_group",     label: "Farmer Group" },
    { value: "fpo",              label: "FPO / Farmer Producer Org." },
    { value: "other",            label: "Other" },
  ],
};

const SOCIAL_CATEGORIES = {
  hi: [
    { value: "general", label: "सामान्य" },
    { value: "sc",      label: "अनुसूचित जाति (SC)" },
    { value: "st",      label: "अनुसूचित जनजाति (ST)" },
    { value: "obc",     label: "अन्य पिछड़ा वर्ग (OBC)" },
    { value: "other",   label: "अन्य" },
  ],
  en: [
    { value: "general", label: "General" },
    { value: "sc",      label: "Scheduled Caste (SC)" },
    { value: "st",      label: "Scheduled Tribe (ST)" },
    { value: "obc",     label: "Other Backward Class (OBC)" },
    { value: "other",   label: "Other" },
  ],
};


/* =====================================================
   SIGNUP PAGE
===================================================== */

function Signup() {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();
  const isHindi = language === "hi";

  // Form state
  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: "",
    confirmPassword: "",
    farmerType: "farmer",
    socialCategory: "general",
    language: language,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const farmerTypes = FARMER_TYPES[language] || FARMER_TYPES.hi;
  const socialCategories = SOCIAL_CATEGORIES[language] || SOCIAL_CATEGORIES.hi;

  // Visual panel steps
  const steps = isHindi ? [
    { title: "खाता बनाएं", text: "नाम, मोबाइल और पासवर्ड से तुरंत रजिस्टर करें।" },
    { title: "फार्म जोड़ें", text: "अपना खेत और फसल की जानकारी दर्ज करें।" },
    { title: "सलाह पाएं", text: "फसल, खाद, सिंचाई और मौसम की स्मार्ट सलाह पाएं।" },
  ] : [
    { title: "Create account", text: "Register with your name, mobile and password." },
    { title: "Add your farm", text: "Enter your farm and crop details." },
    { title: "Get smart advice", text: "Receive personalized farming guidance." },
  ];


  /* -------------------------------------------
     FIELD CHANGE
  ------------------------------------------- */

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };


  /* -------------------------------------------
     VALIDATE
  ------------------------------------------- */

  const validate = () => {
    if (!form.name.trim()) {
      return isHindi ? "पूरा नाम भरें।" : "Please enter your full name.";
    }
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.trim())) {
      return isHindi
        ? "10 अंकों का मोबाइल नंबर भरें।"
        : "Enter a valid 10-digit mobile number.";
    }
    if (form.password.length < 6) {
      return isHindi
        ? "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।"
        : "Password must be at least 6 characters.";
    }
    if (form.password !== form.confirmPassword) {
      return isHindi
        ? "पासवर्ड मेल नहीं खाते।"
        : "Passwords do not match.";
    }
    return null;
  };


  /* -------------------------------------------
     SUBMIT
  ------------------------------------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name:           form.name.trim(),
        phone:          form.phone.trim(),
        password:       form.password,
        language:       form.language,
        farmerType:     form.farmerType,
        socialCategory: form.socialCategory,
      };

      await registerUser(payload);

      setSuccess(
        isHindi
          ? "✓ खाता सफलतापूर्वक बना! लॉगिन पेज पर जा रहे हैं..."
          : "✓ Account created successfully! Redirecting to login..."
      );

      setTimeout(() => {
        navigate("/login");
      }, 1800);

    } catch (err) {
      console.error("Signup error:", err);
      setError(
        err.message ||
        (isHindi ? "रजिस्ट्रेशन नहीं हो सका।" : "Registration failed. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };


  /* -------------------------------------------
     RENDER
  ------------------------------------------- */

  return (
    <main className="signup-page">

      {/* ====================================
          LEFT — Visual panel
      ==================================== */}

      <div className="signup-visual">
        <img
          className="signup-visual-image"
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&auto=format&fit=crop&q=80"
          alt="Beautiful green crop field"
          loading="lazy"
          onError={(e) => { e.target.style.display = "none"; }}
        />

        <div className="signup-visual-content">

          <div className="signup-visual-badge">
            <Sprout size={14} />
            {isHindi ? "3 आसान चरणों में शुरू करें" : "Get started in 3 simple steps"}
          </div>

          <h1 className="signup-visual-title">
            {isHindi
              ? "आज ही किसान\nसहायक से जुड़ें।"
              : "Join Kisan\nSahayak today."}
          </h1>

          <p className="signup-visual-subtitle">
            {isHindi
              ? "मुफ़्त रजिस्टर करें और अपनी खेती को स्मार्ट बनाएं।"
              : "Register for free and make your farming smarter."}
          </p>

          <div className="signup-visual-steps">
            {steps.map((step, i) => (
              <div key={i} className="signup-visual-step">
                <div className="signup-visual-step-num">{i + 1}</div>
                <div className="signup-visual-step-text">
                  <div className="signup-visual-step-title">{step.title}</div>
                  {step.text}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>


      {/* ====================================
          RIGHT — Form panel
      ==================================== */}

      <div className="signup-form-panel">
        <div className="signup-form-inner">

          {/* Brand */}
          <div className="signup-brand">
            <div className="signup-brand-icon">🌾</div>
            <span className="signup-brand-name">
              {isHindi ? "किसान सहायक" : "Kisan Sahayak"}
            </span>
          </div>

          {/* Title */}
          <div className="signup-header">
            <h1 className="signup-title">
              {isHindi ? "नया खाता बनाएं" : "Create your account"}
            </h1>
            <p className="signup-subtitle">
              {isHindi
                ? "मुफ़्त रजिस्टर करें और शुरू करें"
                : "Register for free and get started"}
            </p>
          </div>

          {/* Language toggle */}
          <div className="signup-language-toggle">
            <button
              type="button"
              className={`signup-lang-btn ${language === "hi" ? "active" : ""}`}
              onClick={() => {
                setLanguage("hi");
                handleChange("language", "hi");
              }}
            >
              हिंदी
            </button>
            <button
              type="button"
              className={`signup-lang-btn ${language === "en" ? "active" : ""}`}
              onClick={() => {
                setLanguage("en");
                handleChange("language", "en");
              }}
            >
              English
            </button>
          </div>

          {/* ---- FORM ---- */}
          <form onSubmit={handleSubmit} className="signup-form" noValidate>

            {/* === BASIC INFO === */}
            <div className="signup-section-title">
              {isHindi ? "मूलभूत जानकारी" : "Basic Information"}
            </div>

            {/* Full name */}
            <div className="signup-form-group">
              <label htmlFor="name" className="signup-form-label">
                {isHindi ? "पूरा नाम" : "Full Name"}
              </label>
              <div className="signup-input-wrapper">
                <span className="signup-input-icon"><User size={17} /></span>
                <input
                  id="name"
                  type="text"
                  className="signup-input"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder={isHindi ? "अपना पूरा नाम लिखें" : "Enter your full name"}
                  autoComplete="name"
                  disabled={loading}
                  maxLength={80}
                />
              </div>
            </div>

            {/* Mobile */}
            <div className="signup-form-group">
              <label htmlFor="phone" className="signup-form-label">
                {isHindi ? "मोबाइल नंबर" : "Mobile Number"}
              </label>
              <div className="signup-input-wrapper">
                <span className="signup-input-icon"><Phone size={17} /></span>
                <input
                  id="phone"
                  type="tel"
                  className="signup-input"
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder={isHindi ? "10 अंकों का मोबाइल नंबर" : "10-digit mobile number"}
                  autoComplete="tel"
                  inputMode="numeric"
                  disabled={loading}
                />
              </div>
              <p className="signup-field-hint">
                {isHindi
                  ? "यही नंबर लॉगिन के लिए उपयोग होगा"
                  : "This number will be used to login"}
              </p>
            </div>

            {/* Password row */}
            <div className="signup-form-row">
              <div className="signup-form-group">
                <label htmlFor="password" className="signup-form-label">
                  {isHindi ? "पासवर्ड" : "Password"}
                </label>
                <div className="signup-input-wrapper">
                  <span className="signup-input-icon"><Lock size={17} /></span>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className="signup-input"
                    value={form.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    placeholder={isHindi ? "कम से कम 6 अक्षर" : "Min. 6 characters"}
                    autoComplete="new-password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="signup-input-right-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div className="signup-form-group">
                <label htmlFor="confirmPassword" className="signup-form-label">
                  {isHindi ? "पासवर्ड दोबारा" : "Confirm Password"}
                </label>
                <div className="signup-input-wrapper">
                  <span className="signup-input-icon"><Lock size={17} /></span>
                  <input
                    id="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    className="signup-input"
                    value={form.confirmPassword}
                    onChange={(e) => handleChange("confirmPassword", e.target.value)}
                    placeholder={isHindi ? "पासवर्ड दोबारा लिखें" : "Re-enter password"}
                    autoComplete="new-password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="signup-input-right-btn"
                    onClick={() => setShowConfirm(!showConfirm)}
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            </div>


            {/* === FARMER DETAILS === */}
            <div className="signup-section-title">
              {isHindi ? "किसान विवरण" : "Farmer Details"}
            </div>

            {/* Farmer type */}
            <div className="signup-form-group">
              <label htmlFor="farmerType" className="signup-form-label">
                {isHindi ? "किसान का प्रकार" : "Farmer Type"}
              </label>
              <div className="signup-input-wrapper">
                <span className="signup-input-icon"><Users size={17} /></span>
                <select
                  id="farmerType"
                  className="signup-select"
                  value={form.farmerType}
                  onChange={(e) => handleChange("farmerType", e.target.value)}
                  disabled={loading}
                >
                  {farmerTypes.map((ft) => (
                    <option key={ft.value} value={ft.value}>{ft.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Social category */}
            <div className="signup-form-group">
              <label htmlFor="socialCategory" className="signup-form-label">
                {isHindi ? "सामाजिक श्रेणी" : "Social Category"}
                <span className="optional-tag">
                  {isHindi ? "(सरकारी योजनाओं के लिए)" : "(for govt. scheme eligibility)"}
                </span>
              </label>
              <div className="signup-input-wrapper">
                <span className="signup-input-icon"><Globe size={17} /></span>
                <select
                  id="socialCategory"
                  className="signup-select"
                  value={form.socialCategory}
                  onChange={(e) => handleChange("socialCategory", e.target.value)}
                  disabled={loading}
                >
                  {socialCategories.map((sc) => (
                    <option key={sc.value} value={sc.value}>{sc.label}</option>
                  ))}
                </select>
              </div>
            </div>


            {/* Error */}
            {error && (
              <div className="signup-error" role="alert">
                <AlertCircle size={16} className="signup-error-icon" />
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="signup-success" role="status">
                <CheckCircle size={16} />
                {success}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="signup-submit-btn"
              disabled={loading || !!success}
            >
              {loading ? (
                <>
                  <span className="signup-spinner" />
                  {isHindi ? "रजिस्टर हो रहा है..." : "Creating account..."}
                </>
              ) : (
                isHindi ? "खाता बनाएं" : "Create account"
              )}
            </button>

            {/* Terms */}
            <p className="signup-terms">
              {isHindi
                ? "रजिस्टर करके आप हमारी सेवा की शर्तें स्वीकार करते हैं।"
                : "By registering you agree to our Terms of Service."}
            </p>

          </form>

          {/* Login link */}
          <p className="signup-footer-text">
            {isHindi ? "पहले से खाता है? " : "Already have an account? "}
            <Link to="/login" className="signup-footer-link">
              {isHindi ? "लॉगिन करें" : "Sign in"}
            </Link>
          </p>

        </div>
      </div>

    </main>
  );
}


export default Signup;
