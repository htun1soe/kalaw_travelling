import { useEffect } from "react";
import { useLocation } from "../../navigation/NavigationProvider.jsx";
import { useKalaw } from "../../providers/KalawProvider.jsx";
import { GalleryLightboxModal } from "./GalleryLightboxModal.jsx";
import { ItemDetailModal } from "./ItemDetailModal.jsx";
import { LiveTripCompanion } from "../maps/ClientMaps.jsx";
export function KalawOverlays() {
  const pathname = useLocation({
    select: (location) => location.pathname,
  });
  const { closeGallery, closeItemModal } = useKalaw();
  useEffect(() => {
    closeGallery();
    closeItemModal();
  }, [pathname, closeGallery, closeItemModal]);
  return (
    <div className="catalog-content">
      <ItemDetailModal />
      <GalleryLightboxModal />
      <LiveTripCompanion />
    </div>
  );
}
