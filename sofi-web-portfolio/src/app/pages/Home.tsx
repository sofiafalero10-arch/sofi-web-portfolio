import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { AudiovisualSection } from "../components/AudiovisualSection";
import { AudioSection } from "../components/AudioSection";
import { PortfolioGallery } from "../components/PortfolioGallery";
import { ArticlesSection } from "../components/ArticlesSection";

export function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <div id="portfolio">
        <AudiovisualSection />
        <AudioSection />
        <PortfolioGallery />
        <ArticlesSection />
      </div>
    </>
  );
}
