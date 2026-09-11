import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "../../../../context/LanguageContext";
import { getAuthSession } from "../../../../services/storage/authStorage";
import "./HomeNavbar.css";

const HomeNavbar = () => {
  const { language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const isLoggedIn = Boolean(getAuthSession());

  const text =
    language === "hi"
      ? {
          home: "होम",
          features: "सुविधाएँ",
          how: "कैसे काम करता है",
          about: "हमारे बारे में",
          login: "लॉगिन करें",
          dashboard: "डैशबोर्ड",
          brand: "किसान सहायक",
          tagline: "स्मार्ट खेती, सरल सलाह",
        }
      : {
          home: "Home",
          features: "Features",
          how: "How it works",
          about: "About",
          login: "Login",
          dashboard: "Dashboard",
          brand: "Kisan Sahayak",
          tagline: "Smarter farming, simpler advice",
        };

  const closeMenu = () => setMenuOpen(false);

  const scrollToSection = (id) => {
    closeMenu();

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className={`home-navbar ${menuOpen ? "menu-open" : ""}`}>
      <div className="home-navbar-inner">
        {/* Brand */}
        <Link to="/" className="home-brand" onClick={closeMenu}>
          <span className="home-brand-mark" aria-hidden="true">
            <span className="home-brand-leaf home-brand-leaf-one" />
            <span className="home-brand-leaf home-brand-leaf-two" />
            <span className="home-brand-stem" />
          </span>

          <span className="home-brand-copy">
            <strong>{text.brand}</strong>
            <small>{text.tagline}</small>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="home-nav" aria-label="Main navigation">
          <button
            type="button"
            className="home-nav-link active"
            onClick={() => scrollToSection("home-hero")}
          >
            {text.home}
          </button>

          <button
            type="button"
            className="home-nav-link"
            onClick={() => scrollToSection("home-features")}
          >
            {text.features}
          </button>

          <button
            type="button"
            className="home-nav-link"
            onClick={() => scrollToSection("home-how")}
          >
            {text.how}
          </button>

          <button
            type="button"
            className="home-nav-link"
            onClick={() => scrollToSection("home-about")}
          >
            {text.about}
          </button>
        </nav>

        {/* Right Actions */}
        <div className="home-nav-actions">
          <div className="home-language-switcher">
            <button
              type="button"
              className={language === "hi" ? "selected" : ""}
              onClick={() => setLanguage("hi")}
            >
              हिन्दी
            </button>

            <span>/</span>

            <button
              type="button"
              className={language === "en" ? "selected" : ""}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
          </div>

          <Link
            to={isLoggedIn ? "/dashboard" : "/login"}
            className="home-nav-cta"
          >
            <span>{isLoggedIn ? text.dashboard : text.login}</span>
            <ArrowUpRight size={17} strokeWidth={2} />
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          type="button"
          className="home-menu-button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className="home-mobile-menu">
        <button
          type="button"
          onClick={() => scrollToSection("home-hero")}
        >
          {text.home}
        </button>

        <button
          type="button"
          onClick={() => scrollToSection("home-features")}
        >
          {text.features}
        </button>

        <button
          type="button"
          onClick={() => scrollToSection("home-how")}
        >
          {text.how}
        </button>

        <button
          type="button"
          onClick={() => scrollToSection("home-about")}
        >
          {text.about}
        </button>

        <Link
          to={isLoggedIn ? "/dashboard" : "/login"}
          onClick={closeMenu}
        >
          {isLoggedIn ? text.dashboard : text.login}
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  );
};

export default HomeNavbar;