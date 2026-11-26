import { useState } from "react";
import { useSeo } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SolidarityCta } from "@/components/sections/SolidarityCta";
import { ProjectFiche } from "@/components/cards/ProjectFiche";
import { Reveal, RevealPhoto } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Heading";
import { CATEGORY_LABEL, PROJECTS, type ProjectCategory } from "@/content/projects";
import { IMG } from "@/content/images";
import { cn } from "@/utils/cn";

const BENEFICIARIES = [
  { name: "Hôpital Saint-Fidèle", place: "Antsakabary", note: "Consultations, hospitalisation, maternité" },
  { name: "École publique", place: "Tavenina", note: "Reconstruction d'une classe, toitures" },
  { name: "École catholique", place: "Tavenina", note: "Mur de soutènement, latrines" },
  { name: "Église du Sacré-Cœur", place: "Tavenina", note: "Cloches, matériel liturgique" },
  { name: "Paroisse Sainte-Croix", place: "Diocèse d'Ambanja", note: "Sept communes du district" },
  { name: "Léproserie", place: "Antsohihy", note: "Matériel acheminé en septembre 2026" },
];

const FILTERS: ("all" | ProjectCategory)[] = ["all", "foi", "sante", "education"];

export default function Actions() {
  useSeo(
    "Nos actions à Madagascar",
    "Projets, établissements bénéficiaires et réalisations de l'AOCFM dans le district missionnaire d'Antsakabary, diocèse d'Ambanja (Madagascar).",
  );
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const list = PROJECTS.filter((p) => filter === "all" || p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Nos actions à Madagascar"
        title="Agir aujourd'hui pour construire demain."
        intro="Des projets précis, dans un territoire précis : le district missionnaire d'Antsakabary, diocèse d'Ambanja, dans la région de la Sofia."
        image={IMG.schoolMount}
        position="50% 55%"
      />

      <section className="section bg-ivory" aria-labelledby="territoire">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <SectionHeading number="01" label="Lieux d'intervention" className="lg:col-span-6" title={<span id="territoire">Antsakabary-Tavenina, au bout de 113 km de piste.</span>} />
          <Reveal className="body-text space-y-5 text-night/80 lg:col-span-5 lg:col-start-8">
            <p>
              L'hôpital Saint-Fidèle se situe à Antsakabary, district de Befandriana Nord, région de la Sofia, province de Mahajanga.
              La route secondaire vers le centre de référence de Befandriana fait 113 km : 7 à 9 heures en saison sèche, et plusieurs jours à pied en saison des pluies.
            </p>
            <p>
              C'est dans cet isolement que l'AOCFM concentre ses actions : réhabiliter, équiper, acheminer, et soutenir celles et ceux qui, sur place, font déjà tenir
              l'école, l'hôpital et la paroisse.
            </p>
          </Reveal>
        </div>

        <div className="container-x mt-16">
          <h2 className="eyebrow mb-6 text-champagne-dark">Établissements et communautés bénéficiaires</h2>
          <ul className="grid border-t border-night/15 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFICIARIES.map((b, i) => (
              <Reveal as="li" key={b.name} delay={(i % 3) * 0.06} className="border-b border-night/15 py-6 lg:pr-8">
                <p className="display-sm text-night">{b.name}</p>
                <p className="mono-label mt-1.5 text-champagne-dark">{b.place}</p>
                <p className="mt-2 text-[0.95rem] text-night/70">{b.note}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white pt-0" aria-labelledby="projets">
        <div className="container-x">
          <div className="flex flex-col gap-8 pt-[clamp(4.5rem,9vw,9rem)] lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading number="02" label="Les projets" title={<span id="projets">Réalisations, projets en cours et besoins.</span>} />
            <div role="tablist" aria-label="Filtrer les projets" className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "mono-label rounded-full border px-5 py-2.5 uppercase tracking-[0.14em] transition-colors",
                    filter === f ? "border-night bg-night text-ivory" : "border-night/25 text-night hover:border-night",
                  )}
                >
                  {f === "all" ? "Tous" : CATEGORY_LABEL[f]}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-12">
            {list.map((p, i) => (
              <ProjectFiche key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-16" aria-label="Transparence">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12">
          <RevealPhoto image={IMG.truckLoad} className="aspect-[16/10] lg:col-span-5" sizes="(min-width:1024px) 40vw, 100vw" />
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow mb-4 text-champagne-dark">Transparence</p>
            <p className="display-sm text-night">
              Les informations présentées ici sont celles publiées par l'association. Pour connaître l'avancement d'un projet, n'hésitez pas à nous écrire.
            </p>
          </Reveal>
        </div>
      </section>

      <SolidarityCta image={IMG.classroomEmpty} />
    </>
  );
}
