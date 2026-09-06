import { useLanguage } from "../../context/LanguageContext";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const { language, setLanguage, t } = useLanguage();

  return (
    <div>
      <h1>🌾 {t("appName")}</h1>

      <p>{t("appTagline")}</p>

      <button onClick={() => setLanguage("hi")}>हिंदी</button>

      <button onClick={() => setLanguage("en")}>English</button>

      <button onClick={() => navigate("/login")}>
        {language === "hi" ? "किसान लॉगिन" : "Farmer Login"}
      </button>
    </div>
  );
}

export default Home;
