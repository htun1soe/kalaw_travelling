import { useCallback, useEffect, useState } from "react";
import { Link } from "../navigation/NavigationProvider.jsx";
import { StatusLabel } from "../components/catalog/StatusLabel.jsx";
import { useKalaw } from "../providers/KalawProvider.jsx";
import { useKalawApi } from "../providers/ApiContext.jsx";
export const BookingsPage = () => {
  const { fetchBookings, updateBookingStatus } = useKalawApi();
  const { user, accountLoading, t } = useKalaw();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchBookings(user?.role === "admin" ? undefined : user?.id);
      setBookings(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load booking requests.");
    } finally {
      setLoading(false);
    }
  }, [user, fetchBookings]);
  useEffect(() => {
    if (user) void loadBookings();
  }, [loadBookings, user]);
  const handleCancel = async (id) => {
    try {
      const updated = await updateBookingStatus(id, "cancelled");
      setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update booking status.");
    }
  };
  return (
    <div className="catalog-content pt-24 pb-24 max-w-[1360px] mx-auto px-6 md:px-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-catalog-sand">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-catalog-terracotta font-medium">
            {t.pages.bookingsEyebrow}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-catalog-pine">
            {t.pages.bookingsTitle}
          </h1>
          <p className="text-sm text-catalog-moss max-w-2xl">{t.pages.bookingsDesc}</p>
        </div>
        <Link
          to="/stays"
          className="px-4 py-2.5 bg-catalog-pine text-catalog-linen text-xs font-medium rounded-sm hover:bg-catalog-moss whitespace-nowrap self-start md:self-auto"
        >
          {t.home.browseAllStays}
        </Link>
      </div>

      {user && error && (
        <div
          role="alert"
          className="mt-6 p-4 border border-catalog-terracotta bg-catalog-terracotta/10 text-sm text-catalog-graphite"
        >
          {error}
        </div>
      )}

      {accountLoading ? (
        <p role="status" className="py-16 text-center text-catalog-moss">
          Loading your account…
        </p>
      ) : !user ? (
        <div className="space-y-4 py-16 text-center">
          <p className="text-catalog-moss">Sign in to view and manage your booking requests.</p>
          <Link
            to="/auth"
            className="inline-flex rounded-sm bg-catalog-pine px-5 py-3 text-sm font-bold text-catalog-linen"
          >
            {t.nav.signIn}
          </Link>
        </div>
      ) : loading ? (
        <div className="py-16 text-center text-sm text-catalog-moss">
          Loading booking requests...
        </div>
      ) : bookings.length === 0 ? (
        <div className="py-16 text-center space-y-4 border-b border-catalog-sand">
          <p className="font-serif text-2xl text-catalog-pine">No booking requests yet.</p>
          <p className="text-sm text-catalog-moss">
            Explore boutique lodges, guided hikes, or vehicle rentals to submit your first request.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-catalog-sand pt-4">
          {bookings.map((bk) => (
            <div key={bk.id} className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-5 space-y-1">
                <p className="text-xs text-catalog-moss tabular-nums">
                  {bk.referenceCode} · {bk.itemType.toUpperCase()}
                </p>
                <h2 className="font-serif text-2xl text-catalog-pine">{bk.itemTitle}</h2>
                {bk.notes && <p className="text-xs text-catalog-moss italic">Note: “{bk.notes}”</p>}
              </div>

              <div className="lg:col-span-3 text-xs text-catalog-graphite space-y-1 tabular-nums">
                <p>
                  Date: <span className="font-medium">{bk.checkIn}</span>
                  {bk.checkOut ? ` → ${bk.checkOut}` : ""}
                </p>
                <p>Party: {bk.guests} Guests</p>
                {bk.totalEstimate > 0 && (
                  <p className="font-medium text-catalog-pine">
                    Est. ${bk.totalEstimate.toLocaleString()}
                  </p>
                )}
              </div>

              <div className="lg:col-span-2">
                <StatusLabel status={bk.status} />
              </div>

              <div className="lg:col-span-2 flex lg:justify-end">
                {bk.status === "pending_verification" && (
                  <button
                    type="button"
                    onClick={() => handleCancel(bk.id)}
                    className="px-3.5 py-2 border border-catalog-sand text-xs font-medium text-catalog-graphite hover:border-catalog-terracotta hover:text-catalog-terracotta rounded-sm cursor-pointer"
                  >
                    {t.actions.cancelRequest}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
