import { useEffect } from "react";
import { useLocation, useNavigate } from "./navigation/NavigationProvider.jsx";
import { legacySectionRedirects } from "./data/navigation.js";
import { getExperiencePage } from "./data/guides.js";
import { HomePage } from "./pages/HomePage.jsx";
import { AboutPage } from "./pages/AboutPage.jsx";
import { DestinationsPage } from "./pages/DestinationsPage.jsx";
import { StaysPage } from "./pages/StaysPage.jsx";
import { FestivalsPage } from "./pages/FestivalsPage.jsx";
import { ThisMonthPage } from "./pages/ThisMonthPage.jsx";
import { LandListingsPage } from "./pages/LandListingsPage.jsx";
import { GuidePage } from "./pages/GuidePage.jsx";
import { ExplorePage } from "./pages/ExplorePage.jsx";
import { ExperiencesPage } from "./pages/ExperiencesPage.jsx";
import { DiningPage } from "./pages/DiningPage.jsx";
import { RentalsPage } from "./pages/RentalsPage.jsx";
import { RealEstatePage } from "./pages/RealEstatePage.jsx";
import { JournalPage } from "./pages/JournalPage.jsx";
import { TripPlannerPage } from "./pages/TripPlannerPage.jsx";
import { AuthPage } from "./pages/AuthPage.jsx";
import { ProfilePage } from "./pages/ProfilePage.jsx";
import { BookingsPage } from "./pages/BookingsPage.jsx";
import { AdminDashboardPage } from "./pages/AdminDashboardPage.jsx";
const pages = {
  "/": HomePage,
  "/about": AboutPage,
  "/destinations": DestinationsPage,
  "/stays": StaysPage,
  "/this-month": ThisMonthPage,
  "/festivals": FestivalsPage,
  "/land-sales": LandListingsPage,
  "/explore": ExplorePage,
  "/experiences": ExperiencesPage,
  "/dining": DiningPage,
  "/rentals": RentalsPage,
  "/real-estate": RealEstatePage,
  "/journal": JournalPage,
  "/plan-trip": TripPlannerPage,
  "/auth": AuthPage,
  "/profile": ProfilePage,
  "/bookings": BookingsPage,
  "/admin": AdminDashboardPage,
};
export function KalawView() {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname.replace(/\/$/, "") || "/";
  useEffect(() => {
    if (pathname === "/travel")
      void navigate({
        to: "/",
        hash: location.hash,
        replace: true,
      });
    if (pathname !== "/") return;
    if (Object.hasOwn(legacySectionRedirects, location.hash)) {
      void navigate({
        to: legacySectionRedirects[location.hash],
        replace: true,
      });
    } else if (getExperiencePage(location.hash)) {
      void navigate({
        to: "/experiences/$slug",
        params: {
          slug: location.hash,
        },
        replace: true,
      });
    }
  }, [pathname, location.hash, navigate]);
  if (pathname === "/travel") return <HomePage />;
  if (pathname.startsWith("/experiences/")) {
    let slug;
    try {
      slug = decodeURIComponent(pathname.slice("/experiences/".length));
    } catch {
      slug = "";
    }
    return <GuidePage slug={slug} />;
  }
  const Page = pages[pathname];
  if (!Page)
    return (
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-20">
        <h1 className="text-4xl">Page unavailable</h1>
      </div>
    );
  return <Page key={pathname + JSON.stringify(location.search)} />;
}
