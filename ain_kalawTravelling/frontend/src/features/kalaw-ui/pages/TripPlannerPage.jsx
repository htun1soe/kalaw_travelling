import { useMemo, useState } from "react";
import { Link } from "../navigation/NavigationProvider.jsx";
import { Calendar, Plus, Trash2 } from "lucide-react";
import { useKalaw } from "../providers/KalawProvider.jsx";
export const TripPlannerPage = () => {
  const {
    destinations,
    stays,
    experiences,
    restaurants,
    rentals,
    tripPlan,
    addToTripPlan,
    removeFromTripPlan,
    clearTripPlan,
    t,
  } = useKalaw();
  const [day, setDay] = useState(1);
  const [itemType, setItemType] = useState("destination");
  const [selectedId, setSelectedId] = useState("");
  const [timeSlot, setTimeSlot] = useState("Morning");
  const options = useMemo(() => {
    if (itemType === "destination") {
      return destinations.map((d) => ({
        id: d.id,
        title: d.name,
        location: d.location,
      }));
    }
    if (itemType === "stay") {
      return stays.map((s) => ({
        id: s.id,
        title: s.name,
        location: s.location,
      }));
    }
    if (itemType === "experience") {
      return experiences.map((e) => ({
        id: e.id,
        title: e.title,
        location: e.location,
      }));
    }
    if (itemType === "restaurant") {
      return restaurants.map((r) => ({
        id: r.id,
        title: r.name,
        location: r.location,
      }));
    }
    return rentals.map((r) => ({
      id: r.id,
      title: r.name,
      location: r.location,
    }));
  }, [itemType, destinations, stays, experiences, restaurants, rentals]);
  const handleAdd = (e) => {
    e.preventDefault();
    const chosen = options.find((o) => o.id === selectedId) || options[0];
    if (!chosen) return;
    addToTripPlan({
      day,
      type: itemType,
      itemId: chosen.id,
      title: chosen.title,
      location: chosen.location,
      timeSlot,
    });
  };
  const days = [1, 2, 3, 4];
  return (
    <div className="catalog-content pt-24 pb-24 max-w-[1360px] mx-auto px-6 md:px-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-catalog-sand">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-catalog-terracotta font-medium">
            {t.pages.tripEyebrow}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-catalog-pine headline-balance">
            {t.pages.tripTitle}
          </h1>
          <p className="text-base text-catalog-graphite/80 leading-relaxed">{t.pages.tripDesc}</p>
        </div>
        {tripPlan.length > 0 && (
          <button
            type="button"
            onClick={clearTripPlan}
            className="px-4 py-2 border border-catalog-terracotta/50 text-xs font-medium text-catalog-terracotta rounded-sm hover:bg-catalog-terracotta/10 cursor-pointer self-start md:self-auto"
          >
            Clear Itinerary
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10">
        {/* Add Step Form */}
        <aside className="lg:col-span-4">
          <form
            onSubmit={handleAdd}
            className="bg-catalog-stone/70 border border-catalog-sand p-6 space-y-4 sticky top-24"
          >
            <h2 className="font-serif text-2xl text-catalog-pine">Add Stop to Plan</h2>

            <div>
              <label className="block text-xs text-catalog-moss mb-1">Trip Day</label>
              <select
                value={day}
                onChange={(e) => setDay(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-sm"
              >
                {days.map((d) => (
                  <option key={d} value={d}>
                    Day {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-catalog-moss mb-1">Category</label>
              <select
                value={itemType}
                onChange={(e) => {
                  setItemType(e.target.value);
                  setSelectedId("");
                }}
                className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-sm"
              >
                <option value="destination">{t.nav.destinations}</option>
                <option value="stay">{t.nav.stays}</option>
                <option value="experience">{t.nav.experiences}</option>
                <option value="restaurant">{t.nav.dining}</option>
                <option value="rental">{t.nav.rentals}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-catalog-moss mb-1">
                Select Place or Service
              </label>
              <select
                value={selectedId || options[0]?.id || ""}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-sm"
              >
                {options.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-catalog-moss mb-1">Time Window</label>
              <input
                type="text"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                placeholder="e.g. 06:30 Sunrise"
                className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-catalog-pine text-catalog-linen text-xs font-medium rounded-sm hover:bg-catalog-moss inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Day {day}</span>
            </button>
          </form>
        </aside>

        {/* Day-by-Day Timeline */}
        <div className="lg:col-span-8 space-y-10">
          {tripPlan.length === 0 ? (
            <div className="border border-catalog-sand p-12 text-center space-y-3">
              <Calendar className="w-6 h-6 text-catalog-moss mx-auto" />
              <p className="font-serif text-2xl text-catalog-pine">Your itinerary is empty.</p>
              <p className="text-sm text-catalog-moss">
                Add viewpoints, stays, or mountain restaurants using the form to start shaping your
                trip.
              </p>
            </div>
          ) : (
            days.map((d) => {
              const items = tripPlan.filter((i) => i.day === d);
              if (items.length === 0) return null;
              return (
                <section key={d} className="space-y-4">
                  <h2 className="font-serif text-3xl text-catalog-pine border-b border-catalog-sand pb-2 tabular-nums">
                    Day 0{d}
                  </h2>
                  <div className="divide-y divide-catalog-sand">
                    {items.map((item) => (
                      <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-xs text-catalog-terracotta uppercase tracking-wider">
                            {item.timeSlot} · {item.type}
                          </p>
                          <h3 className="font-serif text-xl text-catalog-pine">{item.title}</h3>
                          <p className="text-xs text-catalog-moss">{item.location}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromTripPlan(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="p-2 text-catalog-moss hover:text-catalog-terracotta cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })
          )}

          <div className="border-t border-catalog-sand pt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-catalog-moss">
              Ready to request availability for your stays or guides?
            </p>
            <div className="flex items-center gap-3">
              <Link
                to="/stays"
                className="px-4 py-2 bg-catalog-pine text-catalog-linen text-xs font-medium rounded-sm hover:bg-catalog-moss"
              >
                {t.home.browseAllStays}
              </Link>
              <Link
                to="/bookings"
                className="px-4 py-2 border border-catalog-pine text-catalog-pine text-xs font-medium rounded-sm hover:bg-catalog-sand/40"
              >
                {t.nav.bookings}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
