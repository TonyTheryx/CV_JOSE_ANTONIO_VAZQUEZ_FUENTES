import "../CSS/HomeScreen.css";
import HeroSection from "../components/HomePage/HeroSection";
import PortfolioSection from "../components/HomePage/PortfolioSection";
import DisciplinesSection from "../components/HomePage/DisciplinesSection";
import TechnologiesSection from "../components/HomePage/TechnologiesSection";
import Footer from "../components/HomePage/Footer";

export default function HomeScreen() {
  return (
    <div className="home-page">
      <main className="home-content">
        <HeroSection />
        <PortfolioSection />
        <DisciplinesSection />
        <TechnologiesSection />
        <Footer />
      </main>
    </div>
  );
}
