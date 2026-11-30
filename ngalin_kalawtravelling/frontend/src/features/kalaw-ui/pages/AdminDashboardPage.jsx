import { Link } from "../navigation/NavigationProvider.jsx";
import { useCallback, useEffect, useState } from "react";
import { Check, Plus, Trash2, X } from "lucide-react";
import { StatusLabel } from "../components/catalog/StatusLabel.jsx";
import { useKalaw } from "../providers/KalawProvider.jsx";
import {
  IMG_BOUTIQUE_VILLA,
  IMG_ESTATE_HOUSE,
  IMG_FOREST_RESERVE,
  IMG_PINE_TRAIL,
  IMG_SHAN_NOODLES,
  IMG_TRAIL_MOTORBIKE,
} from "../data/catalog.js";
import { useKalawApi } from "../providers/ApiContext.jsx";
export function AdminDashboardPage() {
  const { user, accountLoading } = useKalaw();
  if (accountLoading) {
    return (
      <p role="status" className="mx-auto max-w-7xl px-6 pt-28 pb-20">
        Loading your account…
      </p>
    );
  }
  if (user?.role !== "admin") {
    return (
      <div className="catalog-content mx-auto max-w-7xl space-y-4 px-6 pt-28 pb-20">
        <h1 className="text-4xl text-catalog-forest">Administrator access</h1>
        <p className="text-catalog-moss">
          Sign in with an administrator account to manage bookings and listings.
        </p>
        <Link
          to="/auth"
          className="inline-flex rounded-sm bg-catalog-pine px-5 py-3 text-sm font-bold text-catalog-linen"
        >
          Sign in
        </Link>
      </div>
    );
  }
  return <AdminDashboard />;
}
function AdminDashboard() {
  const {
    createArticle,
    createDestination,
    createExperience,
    createPropertyListing,
    createRental,
    createRestaurant,
    createStay,
    deleteCatalogItem,
    fetchBookings,
    fetchUsers,
    updateBookingStatus,
  } = useKalawApi();
  const {
    destinations,
    stays,
    experiences,
    restaurants,
    rentals,
    properties,
    articles,
    refreshCatalog,
  } = useKalaw();
  const [tab, setTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  // Quick Add state
  const [newTitle, setNewTitle] = useState("");
  const [newLocation, setNewLocation] = useState("Kalaw Hills");
  const [newPrice, setNewPrice] = useState("120");
  const [newSummary, setNewSummary] = useState("");
  const [creating, setCreating] = useState(false);
  const loadAdminData = useCallback(async () => {
    try {
      const [bkList, userList] = await Promise.all([fetchBookings(), fetchUsers()]);
      setBookings(bkList);
      setUsers(userList);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load admin records.");
    }
  }, [fetchBookings, fetchUsers]);
  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);
  const handleBookingDecision = async (id, status) => {
    try {
      const updated = await updateBookingStatus(id, status);
      setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update booking.");
    }
  };
  const handleDelete = async (resource, id) => {
    try {
      await deleteCatalogItem(resource, id);
      await refreshCatalog();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    }
  };
  const handleQuickCreate = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setCreating(true);
    setError(null);
    try {
      if (tab === "destinations") {
        await createDestination({
          name: newTitle,
          location: newLocation,
          shortDescription: newSummary || "Highland destination in Kalaw.",
          image: IMG_PINE_TRAIL,
        });
      } else if (tab === "stays") {
        await createStay({
          name: newTitle,
          location: newLocation,
          pricePerNight: Number(newPrice) || 95,
          shortDescription: newSummary || "Boutique highland stay in Kalaw.",
          images: [IMG_BOUTIQUE_VILLA],
        });
      } else if (tab === "experiences") {
        await createExperience({
          title: newTitle,
          location: newLocation,
          pricePerGuest: Number(newPrice) || 55,
          shortDescription: newSummary || "Guided Kalaw local experience.",
          image: IMG_PINE_TRAIL,
        });
      } else if (tab === "restaurants") {
        await createRestaurant({
          name: newTitle,
          location: newLocation,
          shortDescription: newSummary || "Authentic Shan highland kitchen.",
          image: IMG_SHAN_NOODLES,
        });
      } else if (tab === "rentals") {
        await createRental({
          name: newTitle,
          location: newLocation,
          pricePerDay: Number(newPrice) || 25,
          shortDescription: newSummary || "Reliable mountain transport service.",
          image: IMG_TRAIL_MOTORBIKE,
        });
      } else if (tab === "properties") {
        await createPropertyListing({
          title: newTitle,
          location: newLocation,
          price: Number(newPrice) || 220000,
          shortDescription: newSummary || "Kalaw residential property listing.",
          images: [IMG_ESTATE_HOUSE],
        });
      } else if (tab === "articles") {
        await createArticle({
          title: newTitle,
          subtitle: newSummary || "Editorial dispatch from Kalaw, Shan State.",
          excerpt: newSummary || "Field notes on highland living and slow travel.",
          coverImage: IMG_FOREST_RESERVE,
        });
      }
      setNewTitle("");
      setNewSummary("");
      await refreshCatalog();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create item.");
    } finally {
      setCreating(false);
    }
  };
  const pendingCount = bookings.filter((b) => b.status === "pending_verification").length;
  const tabs = [
    {
      id: "bookings",
      label: "Bookings",
      count: bookings.length,
    },
    {
      id: "destinations",
      label: "Destinations",
      count: destinations.length,
    },
    {
      id: "stays",
      label: "Stays",
      count: stays.length,
    },
    {
      id: "experiences",
      label: "Experiences",
      count: experiences.length,
    },
    {
      id: "restaurants",
      label: "Restaurants",
      count: restaurants.length,
    },
    {
      id: "rentals",
      label: "Rentals",
      count: rentals.length,
    },
    {
      id: "properties",
      label: "Properties",
      count: properties.length,
    },
    {
      id: "articles",
      label: "Journal",
      count: articles.length,
    },
    {
      id: "users",
      label: "Users",
      count: users.length,
    },
  ];
  return (
    <div className="catalog-content pt-24 pb-24 max-w-[1360px] mx-auto px-6 md:px-10 space-y-10">
      <div className="border-b border-catalog-sand pb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-catalog-terracotta font-medium">
          Kalaw Operations Desk
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-catalog-pine">
          Admin &amp; Content Management
        </h1>
        <p className="text-sm text-catalog-moss">
          Verify incoming booking requests, curate destinations and stays, publish journal
          dispatches, and manage marketplace listings.
        </p>
      </div>

      {/* Overview Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 tabular-nums">
        <div className="border border-catalog-sand p-5 bg-catalog-stone/50">
          <p className="text-xs text-catalog-moss">Pending Verification</p>
          <p className="font-serif text-4xl text-catalog-terracotta mt-1">{pendingCount}</p>
        </div>
        <div className="border border-catalog-sand p-5 bg-catalog-stone/50">
          <p className="text-xs text-catalog-moss">Stays &amp; Destinations</p>
          <p className="font-serif text-4xl text-catalog-pine mt-1">
            {stays.length + destinations.length}
          </p>
        </div>
        <div className="border border-catalog-sand p-5 bg-catalog-stone/50">
          <p className="text-xs text-catalog-moss">Real Estate Listings</p>
          <p className="font-serif text-4xl text-catalog-pine mt-1">{properties.length}</p>
        </div>
        <div className="border border-catalog-sand p-5 bg-catalog-stone/50">
          <p className="text-xs text-catalog-moss">Registered Users</p>
          <p className="font-serif text-4xl text-catalog-pine mt-1">{users.length}</p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="p-3 border border-catalog-terracotta bg-catalog-terracotta/10 text-xs text-catalog-graphite"
        >
          {error}
        </div>
      )}

      {/* Tab Bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-catalog-sand pb-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer tabular-nums whitespace-nowrap ${tab === t.id ? "bg-catalog-pine text-catalog-linen" : "text-catalog-graphite/80 hover:bg-catalog-sand/50"}`}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {/* Quick Create Bar for Catalog Tabs */}
      {tab !== "bookings" && tab !== "users" && (
        <form
          onSubmit={handleQuickCreate}
          className="border border-catalog-sand bg-catalog-stone/40 p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
        >
          <div className="md:col-span-3">
            <label className="block text-xs text-catalog-moss mb-1">
              New {tab.slice(0, -1)} Title
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Enter title..."
              className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-xs"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs text-catalog-moss mb-1">Location</label>
            <input
              type="text"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-xs"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs text-catalog-moss mb-1">Rate / Price ($)</label>
            <input
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-xs tabular-nums"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs text-catalog-moss mb-1">Short Summary</label>
            <input
              type="text"
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="Editorial summary..."
              className="w-full px-3 py-2 bg-white/80 border border-catalog-sand text-xs"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={creating}
              className="w-full py-2 px-3 bg-catalog-pine text-catalog-linen text-xs font-medium rounded-sm hover:bg-catalog-moss inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{creating ? "Adding..." : "Publish"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab Content */}
      {tab === "bookings" && (
        <div className="overflow-x-auto border border-catalog-sand">
          <table className="w-full text-left text-xs">
            <thead className="bg-catalog-stone/70 border-b border-catalog-sand text-catalog-moss uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Reference</th>
                <th className="py-3 px-4">Guest</th>
                <th className="py-3 px-4">Listing</th>
                <th className="py-3 px-4">Dates / Party</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-catalog-sand tabular-nums">
              {bookings.map((bk) => (
                <tr key={bk.id} className="hover:bg-catalog-stone/30">
                  <td className="py-3.5 px-4 font-medium text-catalog-pine">{bk.referenceCode}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-catalog-graphite">{bk.userName}</div>
                    <div className="text-catalog-moss">{bk.userEmail}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="text-catalog-pine font-medium">{bk.itemTitle}</div>
                    <div className="text-catalog-moss uppercase">{bk.itemType}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    {bk.checkIn}
                    {bk.checkOut ? ` → ${bk.checkOut}` : ""} · {bk.guests} guests
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusLabel status={bk.status} />
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {bk.status === "pending_verification" && (
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleBookingDecision(bk.id, "verified")}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-catalog-pine text-catalog-linen rounded-sm hover:bg-catalog-moss cursor-pointer"
                        >
                          <Check className="w-3 h-3" />
                          <span>Verify</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleBookingDecision(bk.id, "declined")}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-catalog-terracotta text-catalog-terracotta rounded-sm hover:bg-catalog-terracotta/10 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                          <span>Decline</span>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "destinations" && (
        <ManagementTable
          rows={destinations.map((d) => ({
            id: d.id,
            title: d.name,
            meta: `${d.category} · ${d.location}`,
            right: d.elevation,
          }))}
          onDelete={(id) => handleDelete("destinations", id)}
        />
      )}
      {tab === "stays" && (
        <ManagementTable
          rows={stays.map((s) => ({
            id: s.id,
            title: s.name,
            meta: `${s.category} · ${s.location}`,
            right: `$${s.pricePerNight}/nt`,
          }))}
          onDelete={(id) => handleDelete("stays", id)}
        />
      )}
      {tab === "experiences" && (
        <ManagementTable
          rows={experiences.map((e) => ({
            id: e.id,
            title: e.title,
            meta: `${e.category} · ${e.duration}`,
            right: `$${e.pricePerGuest}`,
          }))}
          onDelete={(id) => handleDelete("experiences", id)}
        />
      )}
      {tab === "restaurants" && (
        <ManagementTable
          rows={restaurants.map((r) => ({
            id: r.id,
            title: r.name,
            meta: `${r.cuisine} · ${r.openingHours}`,
            right: r.priceRange,
          }))}
          onDelete={(id) => handleDelete("restaurants", id)}
        />
      )}
      {tab === "rentals" && (
        <ManagementTable
          rows={rentals.map((r) => ({
            id: r.id,
            title: r.name,
            meta: `${r.category} · ${r.capacity}`,
            right: `$${r.pricePerDay}/day`,
          }))}
          onDelete={(id) => handleDelete("rentals", id)}
        />
      )}
      {tab === "properties" && (
        <ManagementTable
          rows={properties.map((p) => ({
            id: p.id,
            title: p.title,
            meta: `${p.category} · ${p.location}`,
            right: `$${p.price.toLocaleString()}`,
          }))}
          onDelete={(id) => handleDelete("properties", id)}
        />
      )}
      {tab === "articles" && (
        <ManagementTable
          rows={articles.map((a) => ({
            id: a.id,
            title: a.title,
            meta: `${a.category} · ${a.author}`,
            right: a.publishedAt,
          }))}
          onDelete={(id) => handleDelete("articles", id)}
        />
      )}

      {tab === "users" && (
        <div className="overflow-x-auto border border-catalog-sand">
          <table className="w-full text-left text-xs">
            <thead className="bg-catalog-stone/70 border-b border-catalog-sand text-catalog-moss uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-catalog-sand">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 px-4 font-medium text-catalog-pine">{u.name}</td>
                  <td className="py-3 px-4 text-catalog-moss">{u.email}</td>
                  <td className="py-3 px-4 uppercase">{u.role}</td>
                  <td className="py-3 px-4">{u.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
const ManagementTable = ({ rows, onDelete }) => (
  <div className="divide-y divide-catalog-sand border border-catalog-sand">
    {rows.map((row) => (
      <div
        key={row.id}
        className="p-4 flex items-center justify-between gap-4 hover:bg-catalog-stone/30"
      >
        <div>
          <p className="font-serif text-lg text-catalog-pine">{row.title}</p>
          <p className="text-xs text-catalog-moss">{row.meta}</p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <span className="text-xs font-medium text-catalog-pine tabular-nums">{row.right}</span>
          <button
            type="button"
            onClick={() => onDelete(row.id)}
            aria-label={`Delete ${row.title}`}
            className="p-1.5 text-catalog-moss hover:text-catalog-terracotta cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    ))}
  </div>
);
