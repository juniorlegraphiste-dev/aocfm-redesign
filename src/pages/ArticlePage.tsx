import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ARTICLES, sortedArticles } from "@/content/articles";
import { imgUrl } from "@/content/images";

export default function ArticlePage() {
  const { slug } = useParams();
  const idx = sortedArticles.findIndex((a) => a.slug === slug);
  const article = ARTICLES.find((a) => a.slug === slug);
  useSeo(article?.title ?? "Actualités", article?.excerpt ?? "", article ? imgUrl(article.cover.id, 1200) : undefined);
  if (!article) return <Navigate to="/actualites" replace />;

  const newer = idx > 0 ? sortedArticles[idx - 1] : undefined;
  const older = idx < sortedArticles.length - 1 ? sortedArticles[idx + 1] : undefined;

  return (
    <>
      <PageHero eyebrow={`${article.category} · ${article.dateLabel}`} title={article.title} image={article.cover} />
      <article className="section bg-ivory">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="lead font-display text-[clamp(1.35rem,1.2vw+1rem,1.9rem)] leading-snug text-deep">{article.excerpt}</p>
            </Reveal>
            <div className="body-text mt-10 space-y-6 text-night/85">
              {article.body.map((p, i) => (
                <Reveal key={i}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            {article.quote && (
              <Reveal>
                <blockquote className="my-14 border-l-2 border-champagne pl-7">
                  <p className="display-md text-night">« {article.quote.text} »</p>
                  <footer className="mono-label mt-4 text-champagne-dark">{article.quote.cite}</footer>
                </blockquote>
              </Reveal>
            )}
            <Reveal className="mt-14 flex flex-wrap gap-4 border-t border-night/10 pt-10">
              {/* <Button to="/soutenir" variant="primary">
                Nous soutenir
              </Button> */}
              <Button to="/#" variant="primary">
                Nous soutenir
              </Button>
              <Button to="/actualites" variant="outline" arrow={false}>
                Toutes les actualités
              </Button>
            </Reveal>
          </div>
        </div>
      </article>

      <nav aria-label="Navigation entre les articles" className="border-t border-night/10 bg-sand">
        <div className="container-x grid md:grid-cols-2">
          {newer ? (
            <Link to={`/actualites/${newer.slug}`} className="group flex flex-col gap-3 py-10 md:border-r md:border-night/10 md:pr-10">
              <span className="mono-label flex items-center gap-2 text-champagne-dark">
                <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" /> Plus récent
              </span>
              <span className="display-sm text-night">{newer.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {older && (
            <Link to={`/actualites/${older.slug}`} className="group flex flex-col gap-3 py-10 md:items-end md:pl-10 md:text-right">
              <span className="mono-label flex items-center gap-2 text-champagne-dark">
                Plus ancien <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="display-sm text-night">{older.title}</span>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
