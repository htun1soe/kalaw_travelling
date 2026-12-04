import { PageHero } from "../components/common/PageHero.jsx";
import { ClosingCta, Services, Welcome } from "../components/sections/index.js";
import { kalawImage } from "../data/guideImages.js";
export function AboutPage() {
  return (
    <>
      <PageHero
        backTo="home"
        image={kalawImage("local-culture.jpg")}
        alt="Local culture in Kalaw"
        eyebrow="Welcome to Kalaw"
        title={
          <>
            About <em className="text-gradient-gold">Kalaw</em>
          </>
        }
        className="min-h-[64svh]"
      >
        <p className="mt-6 max-w-xl text-lg text-deep-foreground/85">
          Pine air, friendly markets and quiet pagodas in the heart of the Shan highlands.
        </p>
      </PageHero>
      <Services />
      <Welcome />
      <ClosingCta />
    </>
  );
}
