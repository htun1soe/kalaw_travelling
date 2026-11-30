import { useSearch } from "../navigation/NavigationProvider.jsx";
import { StaysPage as StaysCatalog } from "./catalog/StaysCatalog.jsx";
import { PageHero } from "../components/common/PageHero.jsx";
import { ClosingCta, Stays } from "../components/sections/index.js";
import { kalawImage } from "../data/guideImages.js";
export function StaysPage() {
  const search = useSearch();
  return (
    <>
      <PageHero
        backTo="home"
        image={kalawImage("fairyland-sunrise.jpg")}
        alt="Sunrise over the hills at Fairyland, Kalaw"
        eyebrow="Where to sleep"
        title={
          <>
            Highland <em className="text-gradient-gold">stays</em>
          </>
        }
        className="min-h-[64svh]"
      >
        <p className="mt-6 max-w-xl text-lg text-deep-foreground/85">
          A pine-forest hideaway and a leafy garden retreat, both close to town.
        </p>
      </PageHero>
      <Stays />
      <StaysCatalog key={JSON.stringify([search.q, search.guests])} />
      <ClosingCta />
    </>
  );
}
