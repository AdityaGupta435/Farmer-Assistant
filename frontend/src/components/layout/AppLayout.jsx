import { useNavigate, useLocation, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  Sprout,
  FlaskConical,
  Droplets,
  Scan,
  Bug,
  CloudSun,
  ReceiptText,
  ScrollText,
  MessageCircle,
  Bell,
  Settings,
  LogOut,
  Languages,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import { getAuthSession, clearAuthSession } from "../../services/storage/authStorage";
import useNetworkStatus from "../../hooks/useNetworkStatus";

import "./AppLayout.css";

/* =====================================================
   NAVIGATION CONFIG
===================================================== */

const NAV_SECTIONS = [
  {
    key: "main",
    labelHi: "मुख्य",
    labelEn: "Main",
    items: [
      { to: "/dashboard",     icon: LayoutDashboard, labelHi: "डैशबोर्ड",     labelEn: "Dashboard" },
      { to: "/profile",       icon: User,            labelHi: "प्रोफ़ाइल",     labelEn: "Profile" },
      { to: "/crop-advice",   icon: Sprout,          labelHi: "फसल सलाह",      labelEn: "Crop Advice" },
    ],
  },
  {
    key: "recommendations",
    labelHi: "सिफ़ारिश",
    labelEn: "Recommendations",
    items: [
      { to: "/fertilizer",    icon: FlaskConical,    labelHi: "खाद सिफ़ारिश",   labelEn: "Fertilizer" },
      { to: "/irrigation",    icon: Droplets,        labelHi: "सिंचाई सलाह",    labelEn: "Irrigation" },
      { to: "/disease-detection", icon: Scan,        labelHi: "रोग पहचान",     labelEn: "Disease" },
      { to: "/pest-management",   icon: Bug,         labelHi: "कीट प्रबंधन",   labelEn: "Pests" },
      { to: "/weather",       icon: CloudSun,        labelHi: "मौसम",           labelEn: "Weather" },
    ],
  },
  {
    key: "finance",
    labelHi: "वित्त",
    labelEn: "Finance",
    items: [
      { to: "/farming-expenses", icon: ReceiptText,  labelHi: "खर्च और मुनाफा",  labelEn: "Expenses" },
      { to: "/government-schemes", icon: ScrollText, labelHi: "सरकारी योजनाएं",  labelEn: "Gov. Schemes" },
    ],
  },
  {
    key: "tools",
    labelHi: "उपकरण",
    labelEn: "Tools",
    items: [
      { to: "/chatbot",       icon: MessageCircle,   labelHi: "AI सहायक",       labelEn: "AI Assistant" },
      { to: "/alerts",        icon: Bell,            labelHi: "अलर्ट",           labelEn: "Alerts" },
      { to: "/settings",      icon: Settings,        labelHi: "सेटिंग",          labelEn: "Settings" },
    ],
  },
];

// Mobile bottom nav — only the 5 most important items
const BOTTOM_NAV_ITEMS = [
  { to: "/dashboard",      icon: LayoutDashboard, labelHi: "होम",      labelEn: "Home" },
  { to: "/crop-advice",    icon: Sprout,          labelHi: "फसल",       labelEn: "Crops" },
  { to: "/disease-detection", icon: Scan,         labelHi: "रोग",        labelEn: "Disease" },
  { to: "/chatbot",        icon: MessageCircle,   labelHi: "AI",         labelEn: "AI" },
  { to: "/profile",        icon: User,            labelHi: "प्रोफ़ाइल",   labelEn: "Profile" },
];


/* =====================================================
   SIDEBAR
===================================================== */

function Sidebar({ user, isHindi, onLogout }) {
  const initials = user?.name
    ? user.name.slice(0, 2).toUpperCase()
    : "KS";

  return (
    <aside className="sidebar" aria-label="Main navigation">

      {/* Brand */}
      <NavLink to="/dashboard" className="sidebar-brand">
        <div className="sidebar-brand-icon">🌾</div>
        <span className="sidebar-brand-name">
          {isHindi ? "किसान सहायक" : "Kisan Sahayak"}
        </span>
      </NavLink>

      {/* Nav sections */}
      <nav className="sidebar-nav">
        {NAV_SECTIONS.map((section) => (
          <div key={section.key} className="sidebar-section">
            <div className="sidebar-section-label">
              {isHindi ? section.labelHi : section.labelEn}
            </div>

            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `sidebar-item ${isActive ? "active" : ""}`
                }
              >
                <span className="sidebar-item-icon">
                  <item.icon size={18} />
                </span>
                <span className="sidebar-label">
                  {isHindi ? item.labelHi : item.labelEn}
                </span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">{initials}</div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{user?.name || "Farmer"}</div>
            <div className="sidebar-user-role">
              {isHindi ? "किसान" : "Farmer"}
            </div>
          </div>
        </div>

        <button className="sidebar-logout-btn" onClick={onLogout}>
          <LogOut size={15} />
          {isHindi ? "लॉगआउट" : "Logout"}
        </button>
      </div>

    </aside>
  );
}


/* =====================================================
   TOPBAR
===================================================== */

function Topbar({ pageTitle, user, isHindi, isOffline, onToggleLanguage }) {
  const initials = user?.name
    ? user.name.slice(0, 2).toUpperCase()
    : "KS";

  return (
    <header className="topbar">
      <div className="topbar-left">
        {/* Mobile brand */}
        <NavLink to="/dashboard" className="topbar-mobile-brand">
          <span className="topbar-mobile-brand-icon">🌾</span>
          <span className="topbar-mobile-brand-name">
            {isHindi ? "किसान सहायक" : "Kisan Sahayak"}
          </span>
        </NavLink>

        {/* Desktop page title */}
        {pageTitle && (
          <h1 className="topbar-page-title">{pageTitle}</h1>
        )}
      </div>

      <div className="topbar-right">
        {/* Offline indicator */}
        {isOffline && (
          <div className="topbar-offline-chip" role="status">
            <span className="topbar-offline-dot" />
            {isHindi ? "ऑफलाइन" : "Offline"}
          </div>
        )}

        {/* Language toggle */}
        <button
          type="button"
          className="topbar-lang-toggle"
          onClick={onToggleLanguage}
          aria-label="Switch language"
        >
          <Languages size={15} />
          {isHindi ? "EN" : "हि"}
        </button>

        {/* Avatar */}
        <div className="topbar-avatar" role="img" aria-label={`User: ${user?.name}`}>
          {initials}
        </div>
      </div>
    </header>
  );
}


/* =====================================================
   MOBILE BOTTOM NAV
===================================================== */

function BottomNav({ isHindi }) {
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      <div className="bottom-nav-inner">
        {BOTTOM_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `bottom-nav-item ${isActive ? "active" : ""}`
            }
          >
            <span className="bottom-nav-icon">
              <item.icon size={20} />
            </span>
            <span className="bottom-nav-label">
              {isHindi ? item.labelHi : item.labelEn}
            </span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}


/* =====================================================
   APP LAYOUT — Main export
   Wrap any authenticated page with this.
===================================================== */

function AppLayout({ children, pageTitle }) {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();
  const { isOffline } = useNetworkStatus();

  const session = getAuthSession();
  const user = session?.user;
  const isHindi = language === "hi";

  const handleLogout = () => {
    clearAuthSession();
    navigate("/login");
  };

  const handleToggleLanguage = () => {
    setLanguage(isHindi ? "en" : "hi");
  };

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <Sidebar
        user={user}
        isHindi={isHindi}
        onLogout={handleLogout}
      />

      {/* Main area */}
      <div className="main-content">

        {/* Topbar */}
        <Topbar
          pageTitle={pageTitle}
          user={user}
          isHindi={isHindi}
          isOffline={isOffline}
          onToggleLanguage={handleToggleLanguage}
        />

        {/* Page content */}
        {children}

      </div>

      {/* Mobile bottom nav */}
      <BottomNav isHindi={isHindi} />

    </div>
  );
}


export default AppLayout;
