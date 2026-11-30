import { ClientOnly } from "../common/ClientOnly.jsx";
import { lazy, Suspense } from "react";
const NavigationMap = lazy(() =>
  import("./PlacesNavigationMap.jsx").then((module) => ({
    default: module.PlacesNavigationMap,
  })),
);
const TripCompanion = lazy(() =>
  import("./LiveTripCompanion.jsx").then((module) => ({
    default: module.LiveTripCompanion,
  })),
);
export function PlacesNavigationMap({ anchorId, ...props }) {
  const fallback = (
    <div
      className="grid min-h-48 place-items-center bg-secondary text-sm text-muted-foreground"
      role="status"
    >
      Loading map…
    </div>
  );
  return (
    <div id={anchorId}>
      <ClientOnly fallback={fallback}>
        <Suspense fallback={fallback}>
          <NavigationMap {...props} />
        </Suspense>
      </ClientOnly>
    </div>
  );
}
export function LiveTripCompanion() {
  return (
    <ClientOnly>
      <Suspense>
        <TripCompanion />
      </Suspense>
    </ClientOnly>
  );
}
