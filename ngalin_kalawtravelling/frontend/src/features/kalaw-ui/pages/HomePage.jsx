import { HeroSection } from "../components/home/HeroSection.jsx";
import { SearchSection } from "../components/home/SearchSection.jsx";
import { TrendingSection } from "../components/home/TrendingSection.jsx";
import { TrendingGallery } from "../components/gallery/TrendingGallery.jsx";
import { PlanningSection } from "../components/home/PlanningSection.jsx";
export function HomePage({ heroProps, searchProps, trendingProps, planningProps } = {}) {
  return (
    <div lang="en" className="bg-catalog-alabaster">
      <HeroSection {...heroProps} />
      <SearchSection searchProps={searchProps} />
      <TrendingSection {...trendingProps}>
        <TrendingGallery />
      </TrendingSection>
      <PlanningSection {...planningProps} />
    </div>
  );
}
