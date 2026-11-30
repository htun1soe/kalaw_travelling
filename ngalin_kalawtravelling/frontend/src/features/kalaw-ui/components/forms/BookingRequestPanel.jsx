import { useMemo, useState } from "react";
import { Link } from "../../navigation/NavigationProvider.jsx";
import { Calendar, CheckCircle2, Clock, Users } from "lucide-react";
import { useKalaw } from "../../providers/KalawProvider.jsx";
import { useKalawApi } from "../../providers/ApiContext.jsx";
export const BookingRequestPanel = ({
  itemType,
  itemId,
  itemTitle,
  unitPrice,
  priceLabel,
  requireCheckOut = false,
  maxGuests = 8,
  ctaLabel,
}) => {
  const { submitBookingRequest } = useKalawApi();
  const { user, t } = useKalaw();
  const [checkIn, setCheckIn] = useState("2026-12-10");
  const [checkOut, setCheckOut] = useState("2026-12-13");
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState(user?.name || "");
  const [guestEmail, setGuestEmail] = useState(user?.email || "");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(null);
  const nightsOrUnits = useMemo(() => {
    if (!requireCheckOut) return itemType === "experience" ? guests : 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut, guests, itemType, requireCheckOut]);
  const totalEstimate = unitPrice > 0 ? unitPrice * nightsOrUnits : 0;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!guestName.trim() || !guestEmail.trim()) {
      setError(t.booking.missingContactError);
      return;
    }
    if (requireCheckOut && new Date(checkOut) <= new Date(checkIn)) {
      setError(t.booking.dateOrderError);
      return;
    }
    setSubmitting(true);
    try {
      const created = await submitBookingRequest({
        userId: user?.id || "guest",
        userName: guestName.trim(),
        userEmail: guestEmail.trim(),
        itemType,
        itemId,
        itemTitle,
        checkIn,
        checkOut: requireCheckOut ? checkOut : undefined,
        guests,
        totalEstimate,
        notes,
      });
      setSubmitted(created);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.booking.serverError);
    } finally {
      setSubmitting(false);
    }
  };
  if (submitted) {
    return (
      <div className="bg-catalog-alabaster luxury-frame p-6 md:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-catalog-brass shrink-0 mt-0.5" />
          <div>
            <p className="text-xs uppercase tracking-widest text-catalog-brass font-medium">
              {t.bookingStatus.pending_verification}
            </p>
            <h3 className="font-serif text-2xl text-catalog-forest mt-1">
              {t.bookingStatus.pending_verification}
            </h3>
          </div>
        </div>
        <p className="text-sm text-catalog-charcoal/85 leading-relaxed">
          {t.booking.recordedMessagePrefix}{" "}
          <span className="font-medium text-catalog-forest">{submitted.itemTitle}</span>{" "}
          {t.booking.recordedMessageMid}{" "}
          <span className="font-medium text-catalog-forest tabular-nums">
            {submitted.referenceCode}
          </span>{" "}
          {t.booking.recordedMessageSuffix}
        </p>
        <div className="border-t border-b border-catalog-brass/25 py-3 space-y-1.5 text-xs text-catalog-olive tabular-nums">
          <div className="flex justify-between">
            <span>{t.booking.requestedDate}</span>
            <span className="text-catalog-charcoal">
              {submitted.checkIn}
              {submitted.checkOut ? ` → ${submitted.checkOut}` : ""}
            </span>
          </div>
          <div className="flex justify-between">
            <span>{t.booking.partySize}</span>
            <span className="text-catalog-charcoal">
              {submitted.guests}{" "}
              {submitted.guests === 1 ? t.booking.guestSingular : t.booking.guestPlural}
            </span>
          </div>
          {submitted.totalEstimate > 0 && (
            <div className="flex justify-between font-medium text-catalog-forest">
              <span>{t.booking.estimatedTotal}</span>
              <span>${submitted.totalEstimate.toLocaleString()}</span>
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/bookings"
            className="px-4 py-2.5 bg-catalog-forest text-catalog-alabaster text-xs font-medium rounded-sm hover:bg-catalog-olive transition-colors"
          >
            {t.booking.manageRequests}
          </Link>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="px-4 py-2.5 border border-catalog-brass/45 text-catalog-forest text-xs font-medium rounded-sm hover:bg-catalog-sand/40 transition-colors cursor-pointer"
          >
            {t.booking.submitAnother}
          </button>
        </div>
      </div>
    );
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-catalog-alabaster luxury-frame p-6 md:p-8 space-y-5"
    >
      <div className="flex items-baseline justify-between border-b border-catalog-brass/25 pb-4">
        <div>
          {unitPrice > 0 ? (
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-3xl text-catalog-forest tabular-nums">
                ${unitPrice.toLocaleString()}
              </span>
              <span className="text-xs text-catalog-olive">{priceLabel}</span>
            </div>
          ) : (
            <span className="font-serif text-2xl text-catalog-forest">{priceLabel}</span>
          )}
        </div>
        <span className="text-xs text-catalog-brass font-medium">{t.booking.requestVerify}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-catalog-olive mb-1.5">
            {requireCheckOut ? t.booking.checkIn : t.booking.preferredDate}
          </label>
          <div className="relative">
            <Calendar className="w-3.5 h-3.5 text-catalog-olive absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-white/80 border border-catalog-sand text-sm text-catalog-charcoal tabular-nums focus:outline-none focus:border-catalog-forest"
            />
          </div>
        </div>

        {requireCheckOut && (
          <div>
            <label className="block text-xs text-catalog-olive mb-1.5">{t.booking.checkOut}</label>
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-catalog-olive absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                required
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-white/80 border border-catalog-sand text-sm text-catalog-charcoal tabular-nums focus:outline-none focus:border-catalog-forest"
              />
            </div>
          </div>
        )}

        <div className={requireCheckOut ? "sm:col-span-2" : ""}>
          <label className="block text-xs text-catalog-olive mb-1.5">{t.booking.partySize}</label>
          <div className="relative">
            <Users className="w-3.5 h-3.5 text-catalog-olive absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full pl-9 pr-3 py-2.5 bg-white/80 border border-catalog-sand text-sm text-catalog-charcoal tabular-nums focus:outline-none focus:border-catalog-forest"
            >
              {Array.from(
                {
                  length: maxGuests,
                },
                (_, idx) => idx + 1,
              ).map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? t.booking.guestSingular : t.booking.guestPlural}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-catalog-olive mb-1.5">{t.booking.fullName}</label>
          <input
            type="text"
            required
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder={t.booking.fullNamePlaceholder}
            className="w-full px-3 py-2.5 bg-white/80 border border-catalog-sand text-sm text-catalog-charcoal focus:outline-none focus:border-catalog-forest"
          />
        </div>
        <div>
          <label className="block text-xs text-catalog-olive mb-1.5">
            {t.booking.emailAddress}
          </label>
          <input
            type="email"
            required
            value={guestEmail}
            onChange={(e) => setGuestEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3 py-2.5 bg-white/80 border border-catalog-sand text-sm text-catalog-charcoal focus:outline-none focus:border-catalog-forest"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-catalog-olive mb-1.5">{t.booking.notesLabel}</label>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t.booking.notesPlaceholder}
          className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-sm text-catalog-charcoal focus:outline-none focus:border-catalog-forest"
        />
      </div>

      {totalEstimate > 0 && (
        <div className="pt-2 border-t border-catalog-brass/25 flex items-center justify-between text-sm">
          <span className="text-catalog-olive tabular-nums">
            ${unitPrice} × {nightsOrUnits}{" "}
            {requireCheckOut
              ? nightsOrUnits === 1
                ? t.booking.nightSingular
                : t.booking.nightPlural
              : itemType === "experience"
                ? nightsOrUnits === 1
                  ? t.booking.guestSingular
                  : t.booking.guestPlural
                : t.booking.daySingular}
          </span>
          <span className="font-semibold text-catalog-forest tabular-nums">
            {t.booking.estPrefix} ${totalEstimate.toLocaleString()}
          </span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="p-3 bg-catalog-terracotta/10 border border-catalog-terracotta text-xs text-catalog-charcoal"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 px-4 bg-catalog-forest text-catalog-alabaster text-sm font-medium rounded-sm hover:bg-catalog-brass disabled:opacity-60 transition-colors cursor-pointer"
      >
        {submitting ? t.actions.submitting : ctaLabel || t.actions.submitBooking}
      </button>

      <p className="flex items-center gap-1.5 text-xs text-catalog-olive">
        <CheckCircle2 className="w-3.5 h-3.5 text-catalog-brass shrink-0" />
        <span>{t.actions.noChargeNote}</span>
      </p>
    </form>
  );
};
