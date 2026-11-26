// import { Link } from "react-router-dom";
// import { ArrowUpRight } from "lucide-react";
// import { COMMITMENTS } from "@/content/site";
// import { IMG, type ImageDef } from "@/content/images";
// import { Reveal, RevealPhoto } from "@/components/ui/Reveal";
// import { SectionHeading } from "@/components/ui/Heading";
// import { cn } from "@/utils/cn";

// const homeImages: Record<string, { main: ImageDef; accent: ImageDef; pos?: string }> = {
//   foi: { main: IMG.chapelInterior, accent: IMG.sacredHeart, pos: "50% 45%" },
//   sante: { main: IMG.maternity, accent: IMG.hospSign },
//   education: { main: IMG.pupilsDesk, accent: IMG.girlRed },
// };

// /** Trois grandes compositions éditoriales : Foi, Santé, Éducation. */
// export function CommitmentsShowcase() {
//   return (
//     <section className="section bg-sand" aria-labelledby="engagements-titre">
//       <div className="container-x">
//         <SectionHeading number="02" label="Nos trois engagements" title={<span id="engagements-titre">Foi, santé, éducation : trois piliers pour agir.</span>} />

//         <div className="mt-[clamp(3.5rem,7vw,7rem)] space-y-[clamp(5rem,10vw,10rem)]">
//           {COMMITMENTS.map((c, i) => {
//             const img = homeImages[c.slug];
//             const flip = i % 2 === 1;
//             return (
//               <article key={c.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
//                 <div className={cn("relative lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
//                   <Link to={`/engagements#${c.slug}`} aria-label={`${c.title} : découvrir cet engagement`} className="group block">
//                     <RevealPhoto
//                       image={img.main}
//                       hoverZoom
//                       position={img.pos}
//                       sizes="(min-width:1024px) 58vw, 100vw"
//                       className="aspect-[4/3] sm:aspect-[16/11]"
//                     />
//                   </Link>
//                   <span
//                     aria-hidden
//                     className={cn(
//                       "pointer-events-none absolute -top-[0.38em] font-display text-[clamp(6rem,14vw,13rem)] leading-none text-champagne/90 mix-blend-normal",
//                       flip ? "-right-2 sm:right-6" : "-left-2 sm:left-6",
//                     )}
//                     style={{ WebkitTextStroke: "0" }}
//                   >
//                     {c.number}
//                   </span>
//                   <RevealPhoto
//                     image={img.accent}
//                     delay={0.2}
//                     sizes="(min-width:1024px) 18vw, 40vw"
//                     className={cn(
//                       "absolute -bottom-8 aspect-[3/4] w-[30%] border-[8px] border-sand shadow-xl sm:w-[26%]",
//                       flip ? "-left-2 sm:-left-8" : "-right-2 sm:-right-8",
//                     )}
//                   />
//                 </div>

//                 <div className={cn("pt-6 lg:col-span-5 lg:pt-0", flip ? "lg:order-1 lg:col-start-1 lg:pr-12" : "lg:pl-14")}>
//                   <Reveal>
//                     <p className="eyebrow mb-4 text-champagne-dark">{c.number} — {c.title}</p>
//                     <h3 className="display-lg text-night">{c.title}</h3>
//                     <p className="mt-2 font-display text-xl italic text-deep">{c.kicker}</p>
//                     <p className="body-text mt-6 text-night/80">{c.intro}</p>
//                     <ul className="mt-6 space-y-2 border-l border-champagne pl-5 text-[0.97rem] text-night/75">
//                       {c.actions.slice(0, 2).map((a) => (
//                         <li key={a}>{a}</li>
//                       ))}
//                     </ul>
//                     <Link
//                       to={`/engagements#${c.slug}`}
//                       className="group mt-8 inline-flex items-center gap-3 font-semibold text-deep transition-colors hover:text-champagne-dark"
//                     >
//                       <span className="border-b border-current pb-0.5">Découvrir l'engagement « {c.title} »</span>
//                       <ArrowUpRight aria-hidden className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
//                     </Link>
//                   </Reveal>
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


import { COMMITMENTS } from "@/content/site";
import { IMG, type ImageDef } from "@/content/images";
import { Reveal, RevealPhoto } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Heading";
import { cn } from "@/utils/cn";

const homeImages: Record<string, { main: ImageDef; accent: ImageDef; pos?: string }> = {
  foi: { main: IMG.chapelInterior, accent: IMG.sacredHeart, pos: "50% 45%" },
  sante: { main: IMG.maternity, accent: IMG.hospSign },
  education: { main: IMG.pupilsDesk, accent: IMG.girlRed },
};

/** Trois grandes compositions éditoriales : Foi, Santé, Éducation. */
export function CommitmentsShowcase() {
  return (
    <section className="section bg-sand" aria-labelledby="engagements-titre">
      <div className="container-x">
        <SectionHeading
          number="02"
          label="Nos trois engagements"
          title={
            <span id="engagements-titre">
              Foi, santé, éducation : trois piliers pour agir.
            </span>
          }
        />

        <div className="mt-[clamp(3.5rem,7vw,7rem)] space-y-[clamp(5rem,10vw,10rem)]">
          {COMMITMENTS.map((c, i) => {
            const img = homeImages[c.slug];
            const flip = i % 2 === 1;

            return (
              <article
                key={c.slug}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6"
              >
                <div
                  className={cn(
                    "relative lg:col-span-7",
                    flip && "lg:order-2 lg:col-start-6",
                  )}
                >
                  <RevealPhoto
                    image={img.main}
                    hoverZoom
                    position={img.pos}
                    sizes="(min-width:1024px) 58vw, 100vw"
                    className="aspect-[4/3] sm:aspect-[16/11]"
                  />

                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute -top-[0.38em] font-display text-[clamp(6rem,14vw,13rem)] leading-none text-champagne/90 mix-blend-normal",
                      flip ? "-right-2 sm:right-6" : "-left-2 sm:left-6",
                    )}
                    style={{ WebkitTextStroke: "0" }}
                  >
                    {c.number}
                  </span>

                  <RevealPhoto
                    image={img.accent}
                    delay={0.2}
                    sizes="(min-width:1024px) 18vw, 40vw"
                    className={cn(
                      "absolute -bottom-8 aspect-[3/4] w-[30%] border-[8px] border-sand shadow-xl sm:w-[26%]",
                      flip ? "-left-2 sm:-left-8" : "-right-2 sm:-right-8",
                    )}
                  />
                </div>

                <div
                  className={cn(
                    "pt-6 lg:col-span-5 lg:pt-0",
                    flip
                      ? "lg:order-1 lg:col-start-1 lg:pr-12"
                      : "lg:pl-14",
                  )}
                >
                  <Reveal>
                    <p className="eyebrow mb-4 text-champagne-dark">
                      {c.number} — {c.title}
                    </p>

                    <h3 className="display-lg text-night">{c.title}</h3>

                    <p className="mt-2 font-display text-xl italic text-deep">
                      {c.kicker}
                    </p>

                    <p className="body-text mt-6 text-night/80">
                      {c.intro}
                    </p>

                    <ul className="mt-6 space-y-2 border-l border-champagne pl-5 text-[0.97rem] text-night/75">
                      {c.actions.slice(0, 2).map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
