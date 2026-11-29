import "../CSS/HomeScreen.css";
import HeroSection from "../components/HomePage/HeroSection";
import PortfolioSection from "../components/HomePage/PortfolioSection";
import DisciplinesSection from "../components/HomePage/DisciplinesSection";
import TechnologiesSection from "../components/HomePage/TechnologiesSection";
import Footer from "../components/HomePage/Footer";
import GifCarousel from "../components/HomePage/GifCarousel";

export default function HomeScreen() {
  return (
    <div className="home-page ">
      <main className="home-content ">
        <HeroSection />
        <GifCarousel></GifCarousel>
        <PortfolioSection />
        <DisciplinesSection />
        <TechnologiesSection />
        <Footer />
      </main>
    </div>
  );
}
