import { ExperiencePage } from "../components/guides/ExperiencePage.jsx";
import { getExperiencePage } from "../data/guides.js";
export function GuidePage({ slug, page = getExperiencePage(slug) }) {
  if (!page)
    return (
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-20">
        <h1 className="text-4xl">Guide unavailable</h1>
      </div>
    );
  return <ExperiencePage key={slug ?? page.title} page={page} />;
}
