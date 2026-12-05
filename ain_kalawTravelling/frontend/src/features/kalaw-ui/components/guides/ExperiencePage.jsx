import { Link } from "../../navigation/NavigationProvider.jsx";
import { useState } from "react";
import stayImage from "../../assets/images/stay-pine-retreat.jpg";
import { ArrowIcon, ChevronIcon } from "../common/icons.jsx";
import { PageHero } from "../common/PageHero.jsx";
import { SectionHeading, container } from "../common/Section.jsx";
import { Button } from "../common/Button.jsx";
import { experiencePages, hotels } from "../../data/guides.js";
import { cn } from "../../utils/cn.js";
const pad = (value) => String(value).padStart(2, "0");
/* ---------- Shared pieces ---------- */
function Gallery({ title, images, tone = "light" }) {
  const [selected, setSelected] = useState(0);
  const count = images.length;
  return (
    <div className="min-w-0">
      <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-luxe">
        <img
          key={selected}
          src={images[selected]}
          alt={`${title}, view ${selected + 1}`}
          loading="lazy"
          className="h-full w-full object-cover animate-fade-up"
        />
        <span className="glass-solid absolute right-4 top-4 rounded-full px-3 py-1.5 font-display text-base text-deep-foreground">
          <span className="text-gold">{pad(selected + 1)}</span> / {pad(count)}
        </span>
        {count > 1 && (
          <div className="absolute bottom-4 right-4 flex gap-2">
            <Button
              variant="glass"
              size="round"
              aria-label={`Previous ${title} photo`}
              onClick={() => setSelected((selected - 1 + count) % count)}
            >
              <ChevronIcon direction="left" />
            </Button>
            <Button
              variant="glass"
              size="round"
              aria-label={`Next ${title} photo`}
              onClick={() => setSelected((selected + 1) % count)}
            >
              <ChevronIcon direction="right" />
            </Button>
          </div>
        )}
      </div>
      {count > 1 && (
        <div
          className="no-scrollbar mt-3 flex gap-3 overflow-x-auto p-1.5"
          role="group"
          aria-label={`${title} photo gallery`}
        >
          {images.map((image, i) => (
            <button
              type="button"
              key={`${image}-${i}`}
              aria-label={`Show ${title} photo ${i + 1}`}
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
              className={cn(
                "h-16 w-20 shrink-0 overflow-hidden rounded-xl transition-all sm:h-20 sm:w-24",
                selected === i ? "ring-2 ring-gold ring-offset-2" : "opacity-60 hover:opacity-100",
                tone === "dark" ? "ring-offset-deep" : "ring-offset-background",
              )}
            >
              <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
function Highlights({ page }) {
  if (!page.highlights?.length) return null;
  return (
    <section
      id="experience-highlights"
      className="relative overflow-hidden bg-gradient-navy py-24 text-deep-foreground"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
      <div className={container}>
        <SectionHeading
          tone="dark"
          eyebrow="Make the most of your visit"
          title={
            <>
              Keep this <em className="text-gradient-gold">in mind</em>
            </>
          }
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {page.highlights.map((item, i) => (
            <article key={item} className="glass rounded-2xl p-7">
              <span className="font-display text-5xl italic text-gold">{pad(i + 1)}</span>
              <p className="mt-4 font-display text-2xl leading-snug">{item}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function MoreToExplore({ currentTitle, prefix, heading }) {
  const entries = Object.entries(experiencePages).filter(([slug, page]) => {
    if (page.title === currentTitle || !page.image) return false;
    return prefix
      ? slug.startsWith(prefix)
      : !slug.startsWith("festival-") && !slug.startsWith("photo-spot-");
  });
  if (!entries.length) return null;
  return (
    <section className="py-24">
      <div className={container}>
        <div className="flex items-end justify-between gap-6">
          <SectionHeading eyebrow="Keep exploring" title={heading} />
          <Button asChild variant="outlineGold" size="xl" className="hidden sm:inline-flex">
            <Link to="/destinations">
              All of Kalaw <ArrowIcon />
            </Link>
          </Button>
        </div>
        <div className="no-scrollbar -mx-5 mt-10 flex snap-x gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
          {entries.map(([slug, page]) => (
            <Link
              key={slug}
              to="/experiences/$slug"
              params={{
                slug,
              }}
              className="group relative h-80 w-64 shrink-0 snap-start overflow-hidden rounded-[1.5rem] text-deep-foreground"
            >
              <img
                src={page.image}
                alt={page.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-card-shade" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="eyebrow text-[0.55rem] text-gold-soft">{page.label}</span>
                <p className="mt-1 font-display text-2xl leading-tight">{page.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
/* ---------- Page types ---------- */
function SlowHillsPage({ page }) {
  return (
    <>
      <PageHero
        image={page.image ?? ""}
        alt={page.alt ?? page.title}
        eyebrow={page.label}
        title={page.title}
      />

      <section className={cn(container, "relative z-10 -mt-16 sm:-mt-24")}>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-[2rem] bg-card p-8 shadow-luxe sm:p-12 lg:col-span-8">
            <span className="eyebrow text-primary-glow">{page.sectionLabel}</span>
            <h2 className="mt-4 text-4xl text-foreground sm:text-5xl">{page.heading}</h2>
            <p className="mt-5 text-lg text-muted-foreground">{page.description}</p>
            {page.highlights?.length ? (
              <a
                href="#experience-highlights"
                className="mt-7 inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-sm font-semibold text-primary [&_svg]:size-4"
              >
                {page.actionLabel} <ArrowIcon />
              </a>
            ) : null}
          </div>
          {page.highlights?.length ? (
            <ul className="hidden flex-col justify-end gap-3 lg:col-span-4 lg:flex">
              {page.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-3 rounded-full bg-secondary px-5 py-3 text-sm text-secondary-foreground"
                >
                  <span className="text-primary-glow">✦</span> {h}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {page.places?.length ? (
        <section className="py-24 lg:py-32" aria-label="Places to explore">
          <div className={container}>
            <SectionHeading
              eyebrow="Explore the gallery"
              title={
                <>
                  Stories from around <em className="text-primary-glow">the highlands</em>
                </>
              }
              description="Browse the photo collection and discover each place at your own pace."
            />
            <div className="mt-16 space-y-24 lg:space-y-32">
              {page.places.map((place, i) => (
                <article
                  key={place.title}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
                >
                  <div
                    className={cn(
                      "min-w-0 lg:col-span-7",
                      i % 2 === 1 && "lg:order-2 lg:col-start-6",
                    )}
                  >
                    <Gallery title={place.title} images={place.gallery} />
                  </div>
                  <div
                    className={cn(
                      "relative min-w-0 lg:col-span-5",
                      i % 2 === 1
                        ? "lg:order-1 lg:col-start-1 lg:row-start-1 lg:-mr-16"
                        : "lg:-ml-16",
                    )}
                  >
                    <div className="rounded-[2rem] bg-card p-8 shadow-luxe sm:p-10">
                      <span className="font-display text-6xl italic text-primary-glow">{pad(i + 1)}</span>
                      <span className="eyebrow mt-3 block text-primary-glow">{place.label}</span>
                      <h3 className="mt-3 text-4xl text-foreground sm:text-5xl">{place.title}</h3>
                      <p className="mt-4 text-muted-foreground">{place.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <div className="h-24" />
      )}

      <Highlights page={page} />
      <MoreToExplore currentTitle={page.title} heading="More of Kalaw" />
    </>
  );
}
function FestivalPage({ page }) {
  return (
    <>
      <PageHero
        image={page.image ?? ""}
        alt={page.alt ?? page.title}
        eyebrow={page.label}
        title={page.title}
        className="min-h-[88svh]"
        aside={
          <div className="glass-solid rounded-2xl p-6 text-right">
            <span className="eyebrow text-gold-soft">Kalaw travel notes</span>
            <span className="mt-2 block font-display text-6xl italic text-gold">
              No. {pad((page.title.length % 9) + 1)}
            </span>
          </div>
        }
      >
        <p className="eyebrow mt-6 text-gold-soft">Gather · Celebrate · Remember</p>
        <p className="mt-4 max-w-xl text-lg text-deep-foreground/85">{page.description}</p>
      </PageHero>

      <section className="py-24">
        <div className={cn(container, "grid items-center gap-10 lg:grid-cols-12")}>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="The moment" title={page.heading} />
          </div>
          <div className="rounded-[2rem] border-l-2 border-gold bg-secondary p-8 lg:col-span-5 lg:col-start-8">
            <p className="font-display text-2xl leading-snug text-secondary-foreground">
              Festival dates and local arrangements can change. Check with local hosts before
              planning your visit, and leave room to enjoy the celebrations at their own pace.
            </p>
          </div>
        </div>
      </section>

      <Highlights page={page} />
      <MoreToExplore currentTitle={page.title} prefix="festival-" heading="More festivals" />
    </>
  );
}
function PhotoPage({ page }) {
  const gallery = page.gallery ?? (page.image ? [page.image] : []);
  const [selected, setSelected] = useState(0);
  const current = gallery[selected] ?? page.image ?? "";
  return (
    <>
      <PageHero
        image={current}
        alt={page.alt ?? page.title}
        eyebrow={page.label}
        title={page.title}
        className="min-h-[92svh]"
        aside={
          <span className="glass-solid inline-block rounded-full px-4 py-2 font-display text-lg">
            <span className="text-gold">{pad(selected + 1)}</span> / {pad(gallery.length)} · Kalaw
          </span>
        }
      >
        <p className="mt-5 max-w-xl text-lg text-deep-foreground/85">{page.heading}</p>
      </PageHero>

      {gallery.length > 1 && (
        <div className={cn(container, "relative z-10 -mt-12")}>
          <div
            className="no-scrollbar flex items-center gap-3 overflow-x-auto rounded-[1.75rem] bg-card p-3 shadow-luxe"
            aria-label={`${page.title} photo gallery`}
          >
            {gallery.map((image, i) => (
              <button
                type="button"
                key={`${image}-${i}`}
                aria-label={`Show gallery photo ${i + 1}`}
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
                className={cn(
                  "h-20 w-28 shrink-0 overflow-hidden rounded-xl transition-all",
                  selected === i
                    ? "ring-2 ring-gold ring-offset-2 ring-offset-card"
                    : "opacity-60 hover:opacity-100",
                )}
              >
                <img src={image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
            {page.galleryNote && (
              <span className="shrink-0 px-4 font-display text-lg italic text-muted-foreground">
                {page.galleryNote}
              </span>
            )}
          </div>
        </div>
      )}

      <section className="py-24">
        <div className={cn(container, "grid gap-10 lg:grid-cols-12")}>
          <div className="lg:col-span-4">
            <span className="eyebrow text-primary-glow">Frame your day</span>
          </div>
          <p className="font-display text-3xl leading-snug text-foreground sm:text-4xl lg:col-span-8">
            {page.description}
          </p>
        </div>
      </section>

      <Highlights page={page} />
      <MoreToExplore currentTitle={page.title} prefix="photo-spot-" heading="More photo spots" />
    </>
  );
}
function StayPage({ page }) {
  return (
    <>
      <PageHero
        image={stayImage}
        alt="A cozy wooden terrace overlooking misty pine hills at dusk"
        eyebrow={page.label}
        title={page.title}
      >
        <p className="mt-5 font-display text-2xl italic text-gold-soft">{page.heading}</p>
        <p className="mt-3 max-w-xl text-lg text-deep-foreground/85">{page.description}</p>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className={cn(container, "space-y-24 lg:space-y-32")}>
          {hotels.map((hotel, i) => (
            <article
              key={hotel.id}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
            >
              <div
                className={cn("min-w-0 lg:col-span-7", i % 2 === 1 && "lg:order-2 lg:col-start-6")}
              >
                <Gallery title={hotel.name} images={hotel.images} />
              </div>
              <div
                className={cn(
                  "relative min-w-0 lg:col-span-5",
                  i % 2 === 1 ? "lg:order-1 lg:col-start-1 lg:row-start-1 lg:-mr-16" : "lg:-ml-16",
                )}
              >
                <div className="rounded-[2rem] bg-card p-8 shadow-luxe sm:p-10">
                  <span className="font-display text-6xl italic text-primary-glow">{pad(i + 1)}</span>
                  <span className="eyebrow mt-3 block text-primary-glow">{hotel.location}</span>
                  <h2 className="mt-3 text-5xl text-foreground">{hotel.name}</h2>
                  <p className="mt-4 text-muted-foreground">{hotel.description}</p>
                  <Button asChild variant="emerald" size="xl" className="mt-8">
                    <a
                      href={`mailto:hello@kalawtravel.com?subject=${encodeURIComponent(`Ask about ${hotel.name}`)}`}
                    >
                      Ask about this stay <ArrowIcon />
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <MoreToExplore currentTitle={page.title} heading="Plan the rest of your trip" />
    </>
  );
}
export function ExperiencePage({ page }) {
  switch (page.type) {
    case "festival":
      return <FestivalPage page={page} />;
    case "photo":
      return <PhotoPage page={page} />;
    case "hotels":
      return <StayPage page={page} />;
    default:
      return <SlowHillsPage page={page} />;
  }
}
