import { useMemo, useState } from "react";
import { Link, useNavigate } from "../navigation/NavigationProvider.jsx";
import { LogOut, ShieldCheck } from "lucide-react";
import { CardMediaCarousel, resolveMediaList } from "../components/catalog/CardMediaCarousel.jsx";
import { FavoriteButton } from "../components/catalog/FavoriteButton.jsx";
import { useKalaw } from "../providers/KalawProvider.jsx";
export const ProfilePage = () => {
  const {
    user,
    signOut,
    updateProfile,
    destinations,
    stays,
    experiences,
    properties,
    localFavorites,
    openItemModal,
    t,
  } = useKalaw();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [location, setLocation] = useState(user?.location || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);
  const favIds = user ? user.favorites : localFavorites;
  const savedItems = useMemo(() => {
    const items = [];
    destinations.forEach((d) => {
      if (favIds.includes(d.id)) {
        items.push({
          id: d.id,
          title: d.name,
          subtitle: `Destination · ${d.location}`,
          media: resolveMediaList(d.media, [d.image], d.name),
          modalItem: {
            kind: "destination",
            data: d,
          },
        });
      }
    });
    stays.forEach((s) => {
      if (favIds.includes(s.id)) {
        items.push({
          id: s.id,
          title: s.name,
          subtitle: `Stay · $${s.pricePerNight}/night`,
          media: resolveMediaList(s.media, s.images, s.name),
          modalItem: {
            kind: "stay",
            data: s,
          },
        });
      }
    });
    experiences.forEach((e) => {
      if (favIds.includes(e.id)) {
        items.push({
          id: e.id,
          title: e.title,
          subtitle: `Experience · ${e.duration}`,
          media: resolveMediaList(e.media, [e.image], e.title),
          modalItem: {
            kind: "experience",
            data: e,
          },
        });
      }
    });
    properties.forEach((p) => {
      if (favIds.includes(p.id)) {
        items.push({
          id: p.id,
          title: p.title,
          subtitle: `Real Estate · $${p.price.toLocaleString()}`,
          media: resolveMediaList(p.media, p.images, p.title),
          modalItem: {
            kind: "property",
            data: p,
          },
        });
      }
    });
    return items;
  }, [favIds, destinations, stays, experiences, properties]);
  if (!user) {
    return (
      <div className="catalog-content pt-28 pb-24 max-w-[1360px] mx-auto px-6 md:px-10 space-y-12">
        <div className="border border-catalog-sand p-8 md:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-serif text-3xl text-catalog-pine">Sign In to Your Profile</h1>
            <p className="text-sm text-catalog-moss">
              Manage your saved Kalaw favorites, booking history, and property inquiries.
            </p>
          </div>
          <Link
            to="/auth"
            className="px-5 py-3 bg-catalog-pine text-catalog-linen text-xs font-medium rounded-sm hover:bg-catalog-moss whitespace-nowrap"
          >
            {t.nav.signIn}
          </Link>
        </div>

        {savedItems.length > 0 && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl text-catalog-pine">Saved Places (Guest Session)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {savedItems.map((item) => (
                <article
                  key={item.id}
                  className="group border border-catalog-sand bg-catalog-linen flex flex-col"
                >
                  <CardMediaCarousel
                    title={item.title}
                    subtitle={item.subtitle}
                    media={item.media}
                    aspectClass="aspect-[4/3]"
                    onOpenInfo={() => openItemModal(item.modalItem)}
                    modalItem={item.modalItem}
                    topRightOverlay={<FavoriteButton itemId={item.id} compact />}
                  />
                  <div className="p-4 space-y-1">
                    <p className="text-xs text-catalog-moss">{item.subtitle}</p>
                    <h3 className="font-serif text-xl text-catalog-pine">
                      <button
                        type="button"
                        onClick={() => openItemModal(item.modalItem)}
                        className="text-left group-hover:text-catalog-terracotta transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(false);
    try {
      await updateProfile({
        name,
        location,
        bio,
      });
      setSavedMsg(true);
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="pt-24 pb-24 max-w-[1360px] mx-auto px-6 md:px-10 space-y-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-catalog-sand">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-catalog-terracotta font-medium">
            {user.role === "admin"
              ? "Administrator Account"
              : user.role === "owner"
                ? "Property Host Account"
                : "Traveler Profile"}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-catalog-pine">{user.name}</h1>
          <p className="text-sm text-catalog-moss">
            {user.email} · {user.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/bookings"
            className="px-4 py-2.5 bg-catalog-pine text-catalog-linen text-xs font-medium rounded-sm hover:bg-catalog-moss"
          >
            {t.nav.bookings}
          </Link>
          {user.role === "admin" && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-catalog-pine text-catalog-pine text-xs font-medium rounded-sm hover:bg-catalog-sand/40"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Dashboard</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              signOut();
              navigate({
                to: "/",
              });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-catalog-sand text-xs font-medium text-catalog-graphite rounded-sm hover:border-catalog-terracotta hover:text-catalog-terracotta cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 border border-catalog-sand p-6 md:p-8 space-y-4 h-fit"
        >
          <h2 className="font-serif text-2xl text-catalog-pine">Account Details</h2>
          <div>
            <label className="block text-xs text-catalog-moss mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-catalog-moss mb-1">Home Base / Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-catalog-moss mb-1">Travel Notes / Bio</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-sm"
            />
          </div>
          <div className="flex items-center justify-between pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 bg-catalog-pine text-catalog-linen text-xs font-medium rounded-sm hover:bg-catalog-moss cursor-pointer"
            >
              {saving ? "Saving..." : "Save Profile"}
            </button>
            {savedMsg && <span className="text-xs text-catalog-moss">Profile updated</span>}
          </div>
        </form>

        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-serif text-3xl text-catalog-pine border-b border-catalog-sand pb-3">
            Saved Favorites ({savedItems.length})
          </h2>
          {savedItems.length === 0 ? (
            <p className="text-sm text-catalog-moss">
              You haven’t saved any destinations, stays, or properties yet. Click the heart icon on
              any listing to save it here.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {savedItems.map((item) => (
                <article
                  key={item.id}
                  className="group border border-catalog-sand bg-catalog-linen flex flex-col"
                >
                  <CardMediaCarousel
                    title={item.title}
                    subtitle={item.subtitle}
                    media={item.media}
                    aspectClass="aspect-[4/3]"
                    onOpenInfo={() => openItemModal(item.modalItem)}
                    modalItem={item.modalItem}
                    topRightOverlay={<FavoriteButton itemId={item.id} compact />}
                  />
                  <div className="p-4 space-y-1">
                    <p className="text-xs text-catalog-moss">{item.subtitle}</p>
                    <h3 className="font-serif text-xl text-catalog-pine">
                      <button
                        type="button"
                        onClick={() => openItemModal(item.modalItem)}
                        className="text-left hover:text-catalog-terracotta transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
