import HomeNavbar from "./components/HomeNavbar/HomeNavbar";
import HeroSection from "./components/HeroSection/HeroSection";
import TrustSection from "./components/TrustSection/TrustSection";
import ProductShowcase from "./components/ProductShowcase/ProductShowcase";
import FeatureSection from "./components/FeatureSection/FeatureSection";
import AssistantSection from "./components/AssistantSection/AssistantSection";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import OfflineSection from "./components/OfflineSection/OfflineSection";
import FinalCTA from "./components/FinalCTA/FinalCTA";
import HomeFooter from "./components/HomeFooter/HomeFooter";

import "./Home.css";

const Home = () => {
  return (
    <main className="home-page">
      <HomeNavbar />

      <HeroSection />

      <TrustSection />

      <ProductShowcase />

      <FeatureSection />
      <AssistantSection/>
      <HowItWorks/>
      <OfflineSection/>
      <FinalCTA/>
      <HomeFooter/>
    </main>
  );
};

export default Home;