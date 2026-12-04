import { ArrowRight } from "lucide-react";
import { CardMediaCarousel, resolveMediaList } from "../components/catalog/CardMediaCarousel.jsx";
import { useKalaw } from "../providers/KalawProvider.jsx";
export const JournalPage = () => {
  const { articles, openItemModal, t } = useKalaw();
  const lead = articles[0];
  const rest = articles.slice(1);
  return (
    <div className="catalog-content pt-24 pb-24 max-w-[1360px] mx-auto px-6 md:px-10">
      <div className="max-w-3xl space-y-4 pb-10 border-b border-catalog-sand">
        <p className="text-xs uppercase tracking-[0.2em] text-catalog-terracotta font-medium">
          {t.pages.journalEyebrow}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-catalog-pine headline-balance">
          {t.pages.journalTitle}
        </h1>
        <p className="text-base text-catalog-graphite/80 leading-relaxed">{t.pages.journalDesc}</p>
      </div>

      {lead && (
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-12 border-b border-catalog-sand items-center group">
          <div className="lg:col-span-7">
            <CardMediaCarousel
              title={lead.title}
              subtitle={`${lead.category} · ${lead.publishedAt} · ${lead.readTime}`}
              media={resolveMediaList(lead.media, [lead.coverImage], lead.title)}
              aspectClass="aspect-[16/10]"
              onOpenInfo={() =>
                openItemModal({
                  kind: "article",
                  data: lead,
                })
              }
              modalItem={{
                kind: "article",
                data: lead,
              }}
            />
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-catalog-moss">
              {lead.category} · {lead.publishedAt} · {lead.readTime}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-catalog-pine headline-balance">
              <button
                type="button"
                onClick={() =>
                  openItemModal({
                    kind: "article",
                    data: lead,
                  })
                }
                className="text-left group-hover:text-catalog-terracotta transition-colors cursor-pointer"
              >
                {lead.title}
              </button>
            </h2>
            <p className="text-base text-catalog-graphite/85 leading-relaxed">{lead.excerpt}</p>
            <button
              type="button"
              onClick={() =>
                openItemModal({
                  kind: "article",
                  data: lead,
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-medium text-catalog-pine pt-2 hover:text-catalog-terracotta cursor-pointer"
            >
              <span>{t.home.readDispatches}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-12">
        {rest.map((art) => (
          <article key={art.id} className="group space-y-4 flex flex-col">
            <CardMediaCarousel
              title={art.title}
              subtitle={`${art.category} · ${art.publishedAt} · ${art.readTime}`}
              media={resolveMediaList(art.media, [art.coverImage], art.title)}
              aspectClass="aspect-[4/3]"
              onOpenInfo={() =>
                openItemModal({
                  kind: "article",
                  data: art,
                })
              }
              modalItem={{
                kind: "article",
                data: art,
              }}
            />
            <p className="text-xs text-catalog-moss">
              {art.category} · {art.publishedAt} · {art.readTime}
            </p>
            <h3 className="font-serif text-2xl text-catalog-pine">
              <button
                type="button"
                onClick={() =>
                  openItemModal({
                    kind: "article",
                    data: art,
                  })
                }
                className="text-left group-hover:text-catalog-terracotta transition-colors cursor-pointer"
              >
                {art.title}
              </button>
            </h3>
            <p className="text-sm text-catalog-graphite/80 leading-relaxed flex-1">{art.excerpt}</p>
            <button
              type="button"
              onClick={() =>
                openItemModal({
                  kind: "article",
                  data: art,
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-medium text-catalog-pine hover:text-catalog-terracotta cursor-pointer self-start"
            >
              <span>{t.home.readDispatches}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};
