import { HeroSection } from "../components/home/HeroSection.jsx";
import { TrendingSection } from "../components/home/TrendingSection.jsx";
import { TrendingGallery } from "../components/gallery/TrendingGallery.jsx";
import { PlanningSection } from "../components/home/PlanningSection.jsx";
export function HomePage({ heroProps, trendingProps, planningProps } = {}) {
  return (
    <div lang="en" className="bg-catalog-alabaster">
      <HeroSection {...heroProps} />
      <TrendingSection {...trendingProps}>
        <TrendingGallery />
      </TrendingSection>
      <PlanningSection {...planningProps} />
    </div>
  );
}
