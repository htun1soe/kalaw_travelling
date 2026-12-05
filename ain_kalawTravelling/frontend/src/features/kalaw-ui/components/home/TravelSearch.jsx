import { useNavigate } from "../../navigation/NavigationProvider.jsx";
import { MapPin, Search } from "lucide-react";
import { siteUrl } from "../../../../sitePaths.js";
import { searchCategories } from "../../data/home.js";
export function TravelSearch({
  categories = searchCategories,
  onSearch,
  destination = "/explore",
} = {}) {
  const navigate = useNavigate();
  function submitSearch(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const query = String(data.get("q") ?? "").trim();
    const category = data.get("type");
    const selection = {
      q: query || undefined,
      type: category === "all" ? undefined : category,
    };
    if (onSearch) {
      onSearch(selection);
      return;
    }
    void navigate({
      to: destination,
      search: {
        q: query || undefined,
        type: category === "all" ? undefined : category,
      },
    });
  }
  return (
    <form
      action={siteUrl(destination)}
      role="search"
      aria-label="Search Kalaw"
      onSubmit={submitSearch}
      className="relative grid gap-4 rounded-2xl border border-catalog-sand/65 bg-card p-4 shadow-luxe sm:grid-cols-[minmax(0,1fr)_11rem_auto] sm:items-end sm:gap-5 sm:p-5"
    >
      <label className="grid min-w-0 gap-1.5 text-sm font-bold text-catalog-forest">
        <span>Search Kalaw</span>
        <span className="relative">
          <MapPin
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-catalog-olive"
          />
          <input
            name="q"
            type="search"
            placeholder="Try pine trails or Shan noodles"
            maxLength={100}
            className="h-12 w-full rounded-lg border border-input bg-catalog-alabaster/60 pr-3 pl-10 font-normal text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </span>
      </label>
      <label className="grid gap-1.5 text-sm font-bold text-catalog-forest">
        <span>Category</span>
        <select
          name="type"
          className="h-12 w-full rounded-lg border border-input bg-catalog-alabaster/60 px-3 font-normal text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {categories.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Search aria-hidden="true" className="size-4" /> Search
      </button>
    </form>
  );
}
