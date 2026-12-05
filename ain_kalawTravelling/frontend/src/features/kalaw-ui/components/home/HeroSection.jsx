import { useCallback, useEffect, useRef, useState } from "react";
import { Bookmark, Compass } from "lucide-react";
import { Link } from "../../navigation/NavigationProvider.jsx";
import { heroPhotos } from "../../data/heroPhotos.js";
import { TRANSLATIONS } from "../../i18n/translations.js";
import { useKalaw } from "../../providers/KalawProvider.jsx";
import { cn } from "../../utils/cn.js";
import { HeroCardRow } from "./HeroCardRow.jsx";
import { HeroControls } from "./HeroControls.jsx";
import "./HeroSection.css";

const AUTOPLAY_MS = 6000;
const TICK_MS = 100;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function HeroSection({
  galleryPhotos = heroPhotos,
  actionTo = "/plan-trip",
  actionLabel,
} = {}) {
  const { lang } = useKalaw();
  const t = TRANSLATIONS[lang]?.hero ?? TRANSLATIONS.en.hero;
  const reducedMotion = usePrefersReducedMotion();

  const slides = galleryPhotos.map((photo) => {
    const localized = t.slides?.[photo.id];
    return {
      ...photo,
      region: localized?.region ?? photo.region ?? "Shan State",
      title: localized?.title ?? photo.title,
      description: localized?.description ?? photo.description ?? t.subtitle,
    };
  });

  const total = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [savedIds, setSavedIds] = useState(() => new Set());
  const touchStartX = useRef(null);

  const goTo = useCallback(
    (index) => {
      setActiveIndex(((index % total) + total) % total);
      setProgress(0);
    },
    [total],
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (reducedMotion || isPaused || total <= 1) return;

    const step = (TICK_MS / AUTOPLAY_MS) * 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveIndex((idx) => (idx + 1) % total);
          return 0;
        }
        return prev + step;
      });
    }, TICK_MS);

    return () => window.clearInterval(timer);
  }, [reducedMotion, isPaused, total]);

  const handleKeyDown = (e) => {
    const tag = e.target?.tagName;
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      e.target?.isContentEditable
    ) {
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const activeSlide = slides[activeIndex] ?? slides[0];
  if (!activeSlide) return null;
  const isSaved = savedIds.has(activeSlide.id);
  const baseLocation = t.location ?? "Shan State, Myanmar";
  const locationLabel =
    activeSlide.region === "Shan State" || activeSlide.region === "ရှမ်းပြည်နယ်"
      ? baseLocation
      : `${baseLocation} · ${activeSlide.region}`;

  const toggleSave = () => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(activeSlide.id)) next.delete(activeSlide.id);
      else next.add(activeSlide.id);
      return next;
    });
  };

  return (
    <section
      aria-labelledby="home-title"
      data-lang={lang}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setIsPaused(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="kalaw-hero"
    >
      {/* Single full-bleed background image driven by activeIndex */}
      <img
        key={activeSlide.id ?? activeSlide.src}
        src={activeSlide.src}
        alt=""
        width={1376}
        height={768}
        loading="eager"
        fetchPriority="high"
        className="kalaw-hero__bg"
      />

      {/* Readability overlays */}
      <div aria-hidden="true" className="kalaw-hero__shade-left" />
      <div aria-hidden="true" className="kalaw-hero__shade-bottom" />

      {/* Main composition: left editorial block + right portrait card row */}
      <div className="kalaw-hero__body">
        <div className="kalaw-hero__copy">
          <div className="kalaw-hero__dash" aria-hidden="true" />
          <p className="kalaw-hero__region">{locationLabel}</p>

          <h1
            id="home-title"
            key={activeSlide.id}
            aria-live="polite"
            className="kalaw-hero__title font-serif"
          >
            {activeSlide.title}
          </h1>

          <p className="kalaw-hero__desc">{activeSlide.description}</p>

          <div className="kalaw-hero__actions">
            <button
              type="button"
              onClick={toggleSave}
              aria-label={isSaved ? t.savedLocation : t.saveLocation}
              aria-pressed={isSaved}
              className="kalaw-hero__bookmark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Bookmark
                aria-hidden="true"
                className={cn("size-4", isSaved && "fill-current")}
              />
            </button>

            <Link
              to={actionTo}
              className="kalaw-hero__pill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Compass aria-hidden="true" className="size-4" />
              {actionLabel ?? t.planCta}
            </Link>
          </div>
        </div>

        <HeroCardRow
          slides={slides}
          activeIndex={activeIndex}
          onSelect={goTo}
        />
      </div>

      {/* Bottom controls */}
      <HeroControls
        activeIndex={activeIndex}
        total={total}
        progress={progress}
        onPrev={goPrev}
        onNext={goNext}
        prevLabel={t.previousSlide}
        nextLabel={t.nextSlide}
      />
    </section>
  );
}
