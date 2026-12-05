import { NavigationProvider } from "./navigation/NavigationProvider.jsx";
import { KalawProvider } from "./providers/KalawProvider.jsx";
import { SiteShell } from "./components/layout/SiteShell.jsx";
import { KalawOverlays } from "./components/overlays/KalawOverlays.jsx";
import { ScrollProgressBar } from "./components/common/ScrollReveal.jsx";
import { KalawView } from "./KalawView.jsx";
export function KalawSite({ location, navigate, navbarProps, children, ...providerProps } = {}) {
  return (
    <NavigationProvider location={location} navigate={navigate}>
      <KalawProvider {...providerProps}>
        <SiteShell navbarProps={navbarProps}>{children ?? <KalawView />}</SiteShell>
        <ScrollProgressBar />
        <KalawOverlays />
      </KalawProvider>
    </NavigationProvider>
  );
}
