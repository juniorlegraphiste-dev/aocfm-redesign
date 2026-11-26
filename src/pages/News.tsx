import { useState } from "react";
import { useSeo } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { ARTICLE_CATEGORIES, sortedArticles } from "@/content/articles";
import { IMG } from "@/content/images";
import { cn } from "@/utils/cn";

export default function News() {
  useSeo("Actualités", "Les nouvelles de l'AOCFM : missions à Madagascar, conteneur, événements et vie de l'association.");
  const [cat, setCat] = useState<string>("Toutes");
  const list = sortedArticles.filter((a) => cat === "Toutes" || a.category === cat);
  const [first, ...rest] = list;

  return (
    <>
      <PageHero
        eyebrow="Actualités"
        title="Les nouvelles de l'association."
        intro="Missions, appels à la solidarité, événements : suivez au fil des semaines ce que vos dons rendent possible."
        image={IMG.truckBanner}
        position="50% 50%"
      />
      <section className="section bg-ivory" aria-label="Articles">
        <div className="container-x">
          <div role="tablist" aria-label="Filtrer par catégorie" className="mb-14 flex flex-wrap gap-2">
            {["Toutes", ...ARTICLE_CATEGORIES].map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  "mono-label rounded-full border px-5 py-2.5 uppercase tracking-[0.14em] transition-colors",
                  cat === c ? "border-night bg-night text-ivory" : "border-night/25 text-night hover:border-night",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          {first && <ArticleCard key={first.slug} article={first} featured />}
          {rest.length > 0 && (
            <div className="mt-16 grid gap-x-8 gap-y-16 border-t border-night/10 pt-16 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
