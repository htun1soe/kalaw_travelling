import { Images } from "lucide-react";
import { trendingGalleryPhotos } from "../../data/trendingGallery.js";
import { useKalaw } from "../../providers/KalawProvider.jsx";
import { HeroGallery } from "./HeroGallery.jsx";

const galleryTitle = "Trending Gallery";
const galleryMedia = trendingGalleryPhotos.map((photo) => ({
  type: "image",
  src: photo.src,
  alt: photo.alt,
  caption: photo.title,
}));

export function TrendingGallery() {
  const { openGallery } = useKalaw();

  function showGallery(index = 0) {
    openGallery(galleryTitle, galleryMedia, index, "Kalaw, Myanmar");
  }

  return (
    <section
      id="trending-gallery"
      aria-labelledby="trending-gallery-heading"
      className="trending-gallery mt-16 overflow-hidden rounded-3xl bg-catalog-forest p-4 text-catalog-alabaster sm:mt-20 sm:p-6 lg:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-5">
        <h3
          id="trending-gallery-heading"
          className="font-display text-4xl leading-none text-catalog-alabaster sm:text-5xl"
        >
          {galleryTitle}
        </h3>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => showGallery()}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-catalog-alabaster/35 px-5 py-2.5 text-sm font-bold text-catalog-alabaster transition-colors hover:bg-catalog-alabaster hover:text-catalog-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
        >
          <Images aria-hidden="true" className="size-4" />
          View all {galleryMedia.length} photos
        </button>
      </div>

      <HeroGallery
        photos={trendingGalleryPhotos}
        label={galleryTitle}
        onOpenPhoto={showGallery}
        aspectClassName="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
        thumbnailLayout="strip"
        className="max-w-none justify-self-stretch md:justify-self-stretch"
      />
    </section>
  );
}
