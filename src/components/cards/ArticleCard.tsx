/* import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/content/articles";
import { RevealPhoto } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";

export function ArticleCard({
  article,
  featured = false,
  light = false,
}: {
  article: Article;
  featured?: boolean;
  light?: boolean;
}) {
  return (
    <article className={cn("group", featured && "grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12")}>
      <Link
        to={`/actualites/${article.slug}`}
        className={cn("block overflow-hidden", featured && "lg:col-span-7")}
        aria-label={`Lire : ${article.title}`}
        tabIndex={-1}
      >
        <RevealPhoto
          image={article.cover}
          hoverZoom
          sizes={featured ? "(min-width:1024px) 58vw, 100vw" : "(min-width:1024px) 30vw, 100vw"}
          className={featured ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3]"}
        />
      </Link>
      <div className={cn(featured ? "lg:col-span-5" : "mt-6")}>
        <p className={cn("mono-label mb-4 flex flex-wrap items-center gap-x-3 gap-y-1", light ? "text-champagne" : "text-champagne-dark")}>
          <span>{article.dateLabel}</span>
          <span aria-hidden className="h-px w-6 bg-current opacity-60" />
          <span className="uppercase tracking-[0.14em]">{article.category}</span>
        </p>
        <h3 className={cn(featured ? "display-md" : "display-sm", light ? "text-ivory" : "text-night")}>
          <Link to={`/actualites/${article.slug}`} className="transition-colors hover:text-deep">
            {article.title}
          </Link>
        </h3>
        <p className={cn("mt-4 line-clamp-4 text-[0.98rem] leading-relaxed", light ? "text-ivory/75" : "text-night/70")}>
          {article.excerpt}
        </p>
        <Link
          to={`/actualites/${article.slug}`}
          className={cn(
            "mt-5 inline-flex items-center gap-2 text-sm font-semibold transition-colors",
            light ? "text-champagne hover:text-ivory" : "text-deep hover:text-champagne-dark",
          )}
        >
          Lire l'article
          <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
 */


import type { Article } from "@/content/articles";
import { RevealPhoto } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";

export function ArticleCard({
  article,
  featured = false,
  light = false,
}: {
  article: Article;
  featured?: boolean;
  light?: boolean;
}) {
  return (
    <article className={cn("group", featured && "grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12")}>
      <div className={cn("block overflow-hidden", featured && "lg:col-span-7")}>
        <RevealPhoto
          image={article.cover}
          hoverZoom
          sizes={featured ? "(min-width:1024px) 58vw, 100vw" : "(min-width:1024px) 30vw, 100vw"}
          className={featured ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3]"}
        />
      </div>

      <div className={cn(featured ? "lg:col-span-5" : "mt-6")}>
        <p className={cn("mono-label mb-4 flex flex-wrap items-center gap-x-3 gap-y-1", light ? "text-champagne" : "text-champagne-dark")}>
          <span>{article.dateLabel}</span>
          <span aria-hidden className="h-px w-6 bg-current opacity-60" />
          <span className="uppercase tracking-[0.14em]">{article.category}</span>
        </p>

        <h3 className={cn(featured ? "display-md" : "display-sm", light ? "text-ivory" : "text-night")}>
          {article.title}
        </h3>

        <p className={cn("mt-4 line-clamp-4 text-[0.98rem] leading-relaxed", light ? "text-ivory/75" : "text-night/70")}>
          {article.excerpt}
        </p>
      </div>
    </article>
  );
}
