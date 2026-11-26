// import { Link } from "react-router-dom";
// import { MapPin } from "lucide-react";
// import { IMG } from "@/content/images";
// import { PROJECTS, CATEGORY_LABEL } from "@/content/projects";
// import { Reveal, RevealPhoto } from "@/components/ui/Reveal";
// import { SectionHeading } from "@/components/ui/Heading";
// import { Button } from "@/components/ui/Button";

// const featured = ["hopital-saint-fidele-antsakabary", "ecole-publique-de-tavenina", "ecole-catholique-de-tavenina", "conteneur-materiel-medical-scolaire"]
//   .map((s) => PROJECTS.find((p) => p.slug === s)!)
//   .filter(Boolean);

// export function ActionsMadagascar() {
//   return (
//     <section className="section bg-night text-ivory" aria-labelledby="actions-titre">
//       <div className="container-x">
//         <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
//           <SectionHeading
//             light
//             number="03"
//             label="Nos actions à Madagascar"
//             className="lg:col-span-8"
//             title={<span id="actions-titre">Agir aujourd'hui pour construire demain.</span>}
//           />
//           <Reveal className="lg:col-span-4">
//             <p className="flex items-start gap-3 text-ivory/75">
//               <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-champagne" />
//               <span>
//                 District missionnaire d'Antsakabary, diocèse d'Ambanja — Région de la Sofia, Madagascar.
//               </span>
//             </p>
//           </Reveal>
//         </div>

//         {/* Mosaïque immersive */}
//         <div className="mt-14 grid gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-2">
//           <RevealPhoto
//             image={IMG.schoolMount}
//             hoverZoom
//             sizes="(min-width:1024px) 58vw, 100vw"
//             className="aspect-[4/3] lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:min-h-[34rem]"
//           />
//           <RevealPhoto
//             image={IMG.hospital1}
//             hoverZoom
//             delay={0.1}
//             sizes="(min-width:1024px) 40vw, 100vw"
//             className="aspect-[16/10] lg:col-span-5 lg:aspect-auto"
//           />
//           <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
//             <RevealPhoto image={IMG.truckBanner} hoverZoom delay={0.15} sizes="(min-width:1024px) 20vw, 50vw" className="aspect-square" />
//             <RevealPhoto image={IMG.girlRed} hoverZoom delay={0.2} sizes="(min-width:1024px) 20vw, 50vw" className="aspect-square" />
//           </div>
//         </div>

//         {/* Projets, informations vérifiées */}
//         <ul className="mt-16 grid gap-x-10 gap-y-2 md:grid-cols-2">
//           {featured.map((p, i) => (
//             <Reveal as="li" key={p.slug} delay={i * 0.07} className="border-t border-ivory/15 py-7">
//               <Link to={`/actions#${p.slug}`} className="group block">
//                 <p className="mono-label mb-3 flex items-center justify-between gap-4 text-champagne">
//                   <span className="uppercase tracking-[0.14em]">{CATEGORY_LABEL[p.category]}</span>
//                   <span className="text-right text-ivory/60">{p.status}</span>
//                 </p>
//                 <h3 className="display-sm transition-colors group-hover:text-champagne">{p.title}</h3>
//                 <p className="mt-3 line-clamp-2 text-[0.97rem] text-ivory/70">{p.summary}</p>
//               </Link>
//             </Reveal>
//           ))}
//         </ul>

//         <Reveal className="mt-12">
//          {/*  <Button to="/actions" variant="gold">
//             Voir toutes nos actions
//           </Button> */}
//           <Button to="/#" variant="gold">
//             Voir toutes nos actions
//           </Button>
//         </Reveal>
//       </div>
//     </section>
//   );
// }


import { MapPin } from "lucide-react";
import { IMG } from "@/content/images";
import { PROJECTS, CATEGORY_LABEL } from "@/content/projects";
import { Reveal, RevealPhoto } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Heading";

const featured = [
  "hopital-saint-fidele-antsakabary",
  "ecole-publique-de-tavenina",
  "ecole-catholique-de-tavenina",
  "conteneur-materiel-medical-scolaire",
]
  .map((s) => PROJECTS.find((p) => p.slug === s)!)
  .filter(Boolean);

export function ActionsMadagascar() {
  return (
    <section className="section bg-night text-ivory" aria-labelledby="actions-titre">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            light
            number="03"
            label="Nos actions à Madagascar"
            className="lg:col-span-8"
            title={<span id="actions-titre">Agir aujourd'hui pour construire demain.</span>}
          />

          <Reveal className="lg:col-span-4">
            <p className="flex items-start gap-3 text-ivory/75">
              <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-champagne" />
              <span>
                District missionnaire d'Antsakabary, diocèse d'Ambanja — Région de la Sofia, Madagascar.
              </span>
            </p>
          </Reveal>
        </div>

        {/* Mosaïque immersive */}
        <div className="mt-14 grid gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-2">
          <RevealPhoto
            image={IMG.schoolMount}
            hoverZoom
            sizes="(min-width:1024px) 58vw, 100vw"
            className="aspect-[4/3] lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:min-h-[34rem]"
          />
          <RevealPhoto
            image={IMG.hospital1}
            hoverZoom
            delay={0.1}
            sizes="(min-width:1024px) 40vw, 100vw"
            className="aspect-[16/10] lg:col-span-5 lg:aspect-auto"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
            <RevealPhoto
              image={IMG.truckBanner}
              hoverZoom
              delay={0.15}
              sizes="(min-width:1024px) 20vw, 50vw"
              className="aspect-square"
            />
            <RevealPhoto
              image={IMG.girlRed}
              hoverZoom
              delay={0.2}
              sizes="(min-width:1024px) 20vw, 50vw"
              className="aspect-square"
            />
          </div>
        </div>

        {/* Projets : informations non cliquables */}
        <ul className="mt-16 grid gap-x-10 gap-y-2 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal
              as="li"
              key={p.slug}
              delay={i * 0.07}
              className="border-t border-ivory/15 py-7"
            >
              <div className="block">
                <p className="mono-label mb-3 flex items-center justify-between gap-4 text-champagne">
                  <span className="uppercase tracking-[0.14em]">
                    {CATEGORY_LABEL[p.category]}
                  </span>
                  <span className="text-right text-ivory/60">
                    {p.status}
                  </span>
                </p>

                <h3 className="display-sm">{p.title}</h3>

                <p className="mt-3 line-clamp-2 text-[0.97rem] text-ivory/70">
                  {p.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
