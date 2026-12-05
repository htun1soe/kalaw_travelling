import { PageHero } from "../components/common/PageHero.jsx";
import { ClosingCta, SeasonalEvents } from "../components/sections/index.js";
import { kalawImage } from "../data/guideImages.js";
export function ThisMonthPage() {
  return (
    <>
      <PageHero
        backTo="home"
        image={kalawImage("flower-hills.jpg")}
        alt="Flower-covered hills in the Shan highlands"
        eyebrow="Seasonal picks"
        title={
          <>
            This month <em className="text-gradient-gold">in Kalaw</em>
          </>
        }
        className="min-h-[64svh]"
      >
        <p className="mt-6 max-w-xl text-lg text-deep-foreground/85">
          Blooms, festivals and the best walks for the season you are visiting.
        </p>
      </PageHero>
      <SeasonalEvents />
      <ClosingCta />
    </>
  );
}
