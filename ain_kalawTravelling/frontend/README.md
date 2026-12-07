# Kalaw Travelling — Today's UI/UX Changes

Summary of the visual consistency, hero polish, and typography updates applied to `frontend/`:

## 1. Global Typography (`Lora` + `Karla`)
- **`src/features/kalaw-ui/styles/build.mjs`**: Replaced `Cormorant Garamond` with `Lora` (`0,400;0,500;0,600;0,700;1,400;1,500`) in the Google Fonts import alongside `Karla`, `DM Sans`, and `Noto Sans Myanmar`.
- **`src/features/kalaw-ui/styles/source.css` & `src/features/kalaw-ui/styles.css`**: Updated `--font-serif`, `--font-display`, and the `[lang="my"]` fallback stack to `Lora` (paired with `Karla` for body copy) and rebuilt the scoped stylesheet via `npm run build:styles`.

## 2. Hero Section & Hero Gallery
- **`src/features/kalaw-ui/components/home/HeroSection.jsx`**:
  - Added a warm red accent (`text-destructive`) to the `MapPin` icon in `Shan State, Myanmar`.
  - Kept `"Find your way"` on a single line with `whitespace-nowrap` while preserving the original responsive `h1` scale and `leading-[1.02]`.
  - Added `shadow-soft` to the `Plan your trip` CTA button.
- **`src/features/kalaw-ui/components/gallery/HeroGallery.jsx`**:
  - Harmonized corner radii (`rounded-2xl` on the gallery card, `rounded-full` on arrow buttons, `rounded-lg` on thumbnails).
  - Updated focus outlines to `focus-visible:outline-ring` for stronger contrast on light surfaces.
  - Updated the active thumbnail state to `border-primary ring-1 ring-primary/40`.

## 3. Explore Bento & Trending Gallery Consistency
- **`src/features/kalaw-ui/components/home/TrendingSection.css`**:
  - Replaced hardcoded off-palette colors (`#163024`, `rgba(15, 38, 27, ...)`, `#d98b8b`, `#241010`, `#ffffff`) with existing semantic tokens (`--deep`, `--deep-foreground`, `--deep-muted`, `--shade-dense`, `--shade-medium`, `--shade-soft`, `--accent`, `--accent-foreground`).
  - Kept 1-line description clamping on mobile (`< 640px`) and enabled 2-line clamping at `min-width: 640px`.
- **`src/features/kalaw-ui/components/gallery/TrendingGallery.jsx`**:
  - Differentiated heading hierarchy (`h3` at `text-3xl md:text-4xl font-medium`, slide `h4` at `text-2xl md:text-3xl font-medium`).
  - Aligned the inner container width and padding (`w-full px-5 py-10 sm:px-8 sm:py-12`) with the parent `TrendingSection`.
- **`src/features/kalaw-ui/data/home.js` & `src/features/kalaw-ui/components/home/TrendingSection.jsx`**:
  - Unified `sectionTitle` to `text-[clamp(2.125rem,5.6vw,4.5rem)] text-catalog-forest` so `Explore Kalaw` and `Plan your visit` share the same responsive heading scale.

## Verification Commands
```sh
npm run build:styles
npm run build
```
