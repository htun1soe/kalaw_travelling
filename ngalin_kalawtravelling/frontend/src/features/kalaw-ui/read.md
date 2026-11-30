# Kalaw React UI

This feature is integrated into the Ngalin frontend under src/features/kalaw-ui. It contains the latest navy, cream, and copper design, including the framed hero gallery, navbar, Trending section, travel pages, shared components, styles, and local media.

## Dependencies

Dependencies are managed by the frontend package.json. Run npm ci from the frontend directory. The components use these libraries.

~~~sh
npm install @radix-ui/react-slot class-variance-authority clsx leaflet lucide-react motion tailwind-merge
~~~

The frontend package.json lists the compatible versions for this app.

## Use the complete UI

~~~jsx
import { KalawSite } from "./features/kalaw-ui/index.js";
import "./features/kalaw-ui/styles.css";

export default function App() {
  return <KalawSite />;
}
~~~

The default UI uses the bundled sample catalog. Links use ordinary browser navigation. Configure your host to serve the React app for its page URLs.

For a main app that already uses React Router, pass its current URL and navigate function.

~~~jsx
import { useLocation, useNavigate } from "react-router-dom";
import { KalawSite } from "./features/kalaw-ui/index.js";
import "./features/kalaw-ui/styles.css";

export function TravelArea() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <KalawSite
      location={location.pathname + location.search + location.hash}
      navigate={(url, options) => navigate(url, options)}
    />
  );
}
~~~

You can supply the same location string and navigation callback from another router. Kalaw navigation callbacks receive a URL string and an object with a replace boolean. The included page URLs match the current travel site.

## Use individual components

The homepage is composed from separate files.

| Component | File | Main inputs |
| --- | --- | --- |
| Navbar | components/layout/Navbar.jsx | user, lang, onToggleLanguage, labels, links, extraLinks |
| HeroSection | components/home/HeroSection.jsx | title, emphasis, location, backgroundImage, galleryPhotos, actionTo, actionLabel |
| HeroGallery | components/gallery/HeroGallery.jsx | photos, label, className |
| TravelSearch | components/home/TravelSearch.jsx | categories, onSearch, destination |
| TrendingSection | components/home/TrendingSection.jsx | items, title, description, moreHref, moreLabel |
| PlanningSection | components/home/PlanningSection.jsx | items, title, stayImage, stayTitle, stayDescription, staysHref |
| GuideCard | components/catalog/GuideCard.jsx | guide |
| ExperiencePage | components/guides/ExperiencePage.jsx | page |

A gallery photo has src, title, and alt fields. A guide card has slug, title, category, description, image, and alt fields, with an optional href.

~~~jsx
import {
  HeroSection,
  KalawTheme,
  NavigationProvider,
  TrendingSection,
} from "./features/kalaw-ui/index.js";
import "./features/kalaw-ui/styles.css";

export function TravelLanding({ photos, guides }) {
  return (
    <KalawTheme>
      <NavigationProvider>
        <HeroSection galleryPhotos={photos} />
        <TrendingSection items={guides} />
      </NavigationProvider>
    </KalawTheme>
  );
}
~~~

KalawTheme provides the scoped colors and typography. NavigationProvider provides link and search behavior. Catalog pages, the connected SiteShell, favorites, reviews, booking forms, and overlays also use KalawProvider.

The complete homepage accepts heroProps, searchProps, trendingProps, and planningProps so you can customize sections together.

## Connect your main app's data and API

Pass your catalog, authenticated user, and API callbacks through KalawSite or KalawProvider.

~~~jsx
<KalawSite
  location={currentUrl}
  navigate={navigateInMainApp}
  user={currentUser}
  onUserChange={setCurrentUser}
  catalog={travelCatalog}
  reviews={travelReviews}
  api={travelApi}
/>
~~~

Keep the API object stable between renders. Your existing API client can handle URLs, credentials, CSRF protection, and response conversion inside these callbacks.

| Callback | Inputs | Expected result |
| --- | --- | --- |
| fetchCatalog | none | Object with destinations, stays, experiences, restaurants, rentals, properties, articles arrays |
| fetchReviews | placeId and goal when supplied | Review array |
| getSession | none | User, an object containing user, or null |
| loginAccount | email | Object containing user |
| registerAccount | object with name, email, role | Object containing user |
| logout | none | Promise |
| updateUserProfile | userId, updates | Updated user |
| toggleFavoriteRemote | userId, itemId | Updated user |
| submitBookingRequest | booking details | Created booking |
| fetchBookings | optional userId | Booking array |
| updateBookingStatus | bookingId, status | Updated booking |
| submitPlaceReview | review details | Created review |
| markReviewHelpful | reviewId | Updated review |
| fetchUsers | none | User array |

The admin UI also accepts createDestination, createStay, createExperience, createRestaurant, createRental, createPropertyListing, createArticle, and deleteCatalogItem callbacks. Creation callbacks receive the form object and return the created record. deleteCatalogItem receives the resource name and record ID.

Use data/sampleData.js as the catalog and review shape reference. A user needs id, name, email, and role. Favorites default to an empty array. Roles control the visible UI, while your API remains responsible for authorization and record ownership.

Backend actions display an unavailable message until their callbacks are connected. The provider uses your authenticated user or getSession callback. Your main app owns authentication credentials.

## Browser preferences

KalawProvider and KalawSite accept language, onLanguageChange, initialTripPlan, persistState, and storagePrefix.

Language, guest favorites, and the trip plan can be persisted by setting persistState to true. Their storage keys use the default kalaw-ui prefix, which can be changed for your app. Authenticated user data is supplied by your main app.

## Styles

Import styles.css once. It is compiled CSS scoped under the .kalaw-ui wrapper, so your main app can use it without configuring Tailwind. The stylesheet imports the same Google fonts used by the design.

The editable Tailwind source and theme variables are in styles/source.css. To rebuild the stylesheet after adding utility classes, run the style build script from the frontend directory.

~~~sh
npm run build:styles
~~~

Adjust the path to match where you copied the folder. Basic colors can also be overridden through a style object on KalawTheme or through themeProps on KalawSite.

~~~jsx
<KalawSite themeProps={{ style: { "--navy-900": "#20344c" } }} />
~~~

## Assets

Local image and video URLs are resolved relative to this folder through ES modules. Copy assets along with the components. The videos account for most of the folder size.

The original guide photos are hosted behind Lovable authentication and were unavailable for export. Those guide galleries use bundled illustration placeholders through data/guideImages.js. The original filenames and URLs are recorded in assets/guide-image-manifest.json. Replace the mappings with your original photo imports, or pass your own page data to ExperiencePage.

Interactive maps use Leaflet, OpenStreetMap, and OSRM.

## Folder layout

~~~text
kalaw-ui/
  components/
    common/       Buttons, headings, theme, animation helpers
    layout/       Navbar, footer, shell, brand
    home/         Hero, search, Trending, planning sections
    gallery/      Reusable hero gallery
    catalog/      Guide, property, media, and status components
    forms/        Booking form
    guides/       Guide page renderer
    sections/     About, destinations, stays, festivals, reviews
    overlays/     Detail modal, lightbox, overlay assembly
    maps/         Maps and navigation UI
  pages/          Complete page components
  providers/      UI state and API callback contexts
  navigation/     Router integration and link helpers
  data/           Sample content, navigation, photo mappings
  i18n/           English and Myanmar translations
  assets/         Images, videos, original guide image manifest
  styles/         Editable source and CSS build helper
  utils/          Shared class and route helpers
  index.js        Public exports
  KalawSite.jsx   Complete UI assembly
  KalawView.jsx   Page selection
  styles.css      Compiled and scoped styles
~~~
