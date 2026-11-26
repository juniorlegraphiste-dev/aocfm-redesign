// import { Link } from "react-router-dom";
// import { ArrowRight } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SolidarityCta } from "@/components/sections/SolidarityCta";
import { Reveal, RevealPhoto } from "@/components/ui/Reveal";
import { COMMITMENTS } from "@/content/site";
import { IMG } from "@/content/images";
import { projectsByCategory } from "@/content/projects";
import { cn } from "@/utils/cn";

export default function Engagements() {
  useSeo(
    "Nos engagements",
    "Foi, santé, éducation : les trois engagements de l'AOCFM au profit du district missionnaire d'Antsakabary, à Madagascar.",
  );
  return (
    <>
      <PageHero
        eyebrow="Nos engagements"
        title="Foi, santé, éducation."
        intro="Trois domaines d'action, un même souci : améliorer concrètement le quotidien des communautés d'Antsakabary-Tavenina."
        image={IMG.schoolFlag}
        position="50% 45%"
      >
        <nav
          aria-label="Aller à un engagement"
          className="flex flex-wrap gap-3"
        >
          {COMMITMENTS.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById(c.slug)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mono-label rounded-full border border-ivory/40 px-5 py-2.5 uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-ivory hover:text-night"
            >
              {c.number} — {c.title}
            </a>
          ))}
        </nav>
      </PageHero>

      {COMMITMENTS.map((c, i) => {
        const dark = c.slug === "foi";
        const projects = projectsByCategory(c.slug);
        return (
          <section
            key={c.slug}
            id={c.slug}
            className={cn("section scroll-mt-20", c.tone)}
            aria-labelledby={`t-${c.slug}`}
          >
            <div className="container-x">
              <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
                <RevealPhoto
                  image={c.image}
                  sizes="(min-width:1024px) 55vw, 100vw"
                  className={cn(
                    "aspect-[4/3] lg:col-span-7",
                    i % 2 === 1 && "lg:order-2 lg:col-start-6",
                  )}
                  position="50% 50%"
                />
                <div
                  className={cn(
                    "lg:col-span-5",
                    i % 2 === 1
                      ? "lg:order-1 lg:col-start-1 lg:pr-6"
                      : "lg:pl-8",
                  )}
                >
                  <Reveal>
                    <p
                      className={cn(
                        "eyebrow mb-5",
                        dark ? "text-champagne" : "text-champagne-dark",
                      )}
                    >
                      {c.number} — Engagement
                    </p>
                    <h2 id={`t-${c.slug}`} className="display-xl">
                      {c.title}
                    </h2>
                    <p
                      className={cn(
                        "mt-4 font-display text-[clamp(1.3rem,1.4vw+0.9rem,1.9rem)] italic",
                        dark ? "text-champagne" : "text-deep",
                      )}
                    >
                      {c.kicker}
                    </p>
                    <p className="lead mt-6 opacity-90">{c.intro}</p>
                  </Reveal>
                </div>
              </div>

              <div className="mt-20 grid gap-14 lg:grid-cols-12">
                <Reveal className="body-text space-y-5 opacity-90 lg:col-span-6">
                  <p className="font-semibold">{c.objective}</p>
                  {c.description.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                </Reveal>
                <div className="lg:col-span-5 lg:col-start-8">
                  <Reveal>
                    <h3
                      className={cn(
                        "eyebrow mb-6",
                        dark ? "text-champagne" : "text-champagne-dark",
                      )}
                    >
                      Nos actions
                    </h3>
                    <ol className="space-y-5">
                      {c.actions.map((a, k) => (
                        <li
                          key={a}
                          className={cn(
                            "flex gap-5 border-t pt-5",
                            dark ? "border-ivory/15" : "border-night/15",
                          )}
                        >
                          <span
                            className={cn(
                              "mono-label pt-1",
                              dark ? "text-champagne" : "text-champagne-dark",
                            )}
                          >
                            {String(k + 1).padStart(2, "0")}
                          </span>
                          <span className="leading-relaxed">{a}</span>
                        </li>
                      ))}
                    </ol>
                  </Reveal>
                </div>
              </div>

              <div className="mt-16 grid grid-cols-3 gap-3 sm:gap-5">
                {c.secondary.map((s, k) => (
                  <RevealPhoto
                    key={s.id}
                    image={s}
                    delay={k * 0.1}
                    hoverZoom
                    sizes="(min-width:1024px) 30vw, 33vw"
                    className="aspect-[4/5]"
                  />
                ))}
              </div>

              <div className="mt-16">
                <h3
                  className={cn(
                    "eyebrow mb-6",
                    dark ? "text-champagne" : "text-champagne-dark",
                  )}
                >
                  Projets associés
                </h3>
                <ul
                  className={cn(
                    "grid border-t md:grid-cols-2",
                    dark ? "border-ivory/15" : "border-night/15",
                  )}
                >
                  {projects.map((p) => (
                    <li
                      key={p.slug}
                      className={cn(
                        "border-b",
                        dark ? "border-ivory/15" : "border-night/15",
                      )}
                    >
                      {/* <Link to={`/actions#${p.slug}`} className="group flex items-center justify-between gap-6 py-6 md:pr-8">
                        <span>
                          <span className="display-sm block transition-colors group-hover:text-champagne-dark">{p.title}</span>
                          <span className="mono-label mt-2 block opacity-70">{p.status}</span>
                        </span>
                        <ArrowRight aria-hidden className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </Link> */}
                      <div className="flex items-center justify-between gap-6 py-6 md:pr-8">
                        <span>
                          <span className="display-sm block">{p.title}</span>
                          <span className="mono-label mt-2 block opacity-70">
                            {p.status}
                          </span>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      <SolidarityCta image={IMG.hospital2} />
    </>
  );
}
