import { DestinationsPage as DestinationsCatalog } from "./catalog/DestinationsCatalog.jsx";
import { PageHero } from "../components/common/PageHero.jsx";
import { ClosingCta, Explore } from "../components/sections/index.js";
import { kalawImage } from "../data/guideImages.js";
export function DestinationsPage() {
  return (
    <>
      <PageHero
        backTo="home"
        image={kalawImage("hero-main-maye-mountain.jpg")}
        alt="Rolling mountains around Kalaw"
        eyebrow="Places & guides"
        title={
          <>
            Kalaw <em className="text-gradient-gold">destinations</em>
          </>
        }
        className="min-h-[64svh]"
      >
        <p className="mt-6 max-w-xl text-lg text-deep-foreground/85">
          Green roads, morning markets and golden pagodas — pick a guide and start wandering.
        </p>
      </PageHero>
      <Explore />
      <DestinationsCatalog />
      <ClosingCta />
    </>
  );
}
