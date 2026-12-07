import { Link } from "../../navigation/NavigationProvider.jsx";
import { Compass, MapPin } from "lucide-react";
import { container } from "../common/Section.jsx";
import { HeroGallery } from "../gallery/HeroGallery.jsx";
import { IMG_HERO_MOUNTAINS } from "../../data/catalog.js";
import { cn } from "../../utils/cn.js";
export function HeroSection({
  title = "Find your way",
  emphasis = "to Kalaw.",
  location = "Shan State, Myanmar",
  backgroundImage = IMG_HERO_MOUNTAINS,
  galleryPhotos,
  actionTo = "/plan-trip",
  actionLabel = "Plan your trip",
} = {}) {
  return (
    <section
      aria-labelledby="home-title"
      className="relative isolate flex min-h-[34rem] items-end bg-secondary text-foreground md:min-h-[40rem] lg:min-h-[42rem]"
    >
      <img
        src={backgroundImage}
        alt=""
        width={1376}
        height={768}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[58%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-home-hero-shade" />
      <div
        className={cn(
          container,
          "grid w-full items-center gap-7 pt-24 pb-16 sm:gap-10 sm:pt-32 sm:pb-24 md:grid-cols-2 md:gap-8 lg:gap-14",
        )}
      >
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-primary-hover uppercase sm:text-sm">
            <MapPin aria-hidden="true" className="size-4 text-destructive" /> {location}
          </p>
          <h1
            id="home-title"
            className="mt-5 text-[clamp(3.25rem,12vw,5.5rem)] leading-[1.02] text-foreground md:text-[clamp(3.75rem,6.5vw,7rem)]"
          >
            <span className="whitespace-nowrap">{title}</span>{" "}
            <em className="block font-normal text-primary-hover">{emphasis}</em>
          </h1>
          <Link
            to={actionTo}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-primary bg-primary px-5 text-sm font-bold text-primary-foreground shadow-soft transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <Compass aria-hidden="true" className="size-4" /> {actionLabel}
          </Link>
        </div>
        <HeroGallery photos={galleryPhotos} />
      </div>
    </section>
  );
}
