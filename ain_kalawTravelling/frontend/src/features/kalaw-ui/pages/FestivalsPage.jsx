import { PageHero } from "../components/common/PageHero.jsx";
import { ClosingCta, Festivals } from "../components/sections/index.js";
import { kalawImage } from "../data/guideImages.js";
export function FestivalsPage() {
  return (
    <>
      <PageHero
        backTo="home"
        image={kalawImage("thadingyut-festival.jpg")}
        alt="Candles glowing during the Thadingyut Festival of Lights"
        eyebrow="Celebrate & discover"
        title={
          <>
            Festivals <em className="text-gradient-gold">&amp; photo spots</em>
          </>
        }
        className="min-h-[64svh]"
      >
        <p className="mt-6 max-w-xl text-lg text-deep-foreground/85">
          Hot-air balloons, festivals of light and viewpoints above the clouds.
        </p>
      </PageHero>
      <Festivals />
      <ClosingCta />
    </>
  );
}
