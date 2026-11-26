import { sortedArticles } from "@/content/articles";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function NewsSection() {
  const [first, ...rest] = sortedArticles;
  return (
    <section className="section bg-ivory" aria-labelledby="actus-titre">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            number="07"
            label="Actualités"
            title={
              <span id="actus-titre">Les nouvelles de l'association.</span>
            }
          />
          {/*  <Reveal>
            <Button to="/actualites" variant="outline">
              Toutes les actualités
            </Button>
          </Reveal> */}
          <Reveal>
            <Button variant="outline" disabled arrow={false}>
              Toutes les actualités
            </Button>
          </Reveal>
        </div>
        <div className="mt-14">
          <ArticleCard article={first} featured />
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-14 border-t border-night/10 pt-16 md:grid-cols-3">
          {rest.slice(0, 3).map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
