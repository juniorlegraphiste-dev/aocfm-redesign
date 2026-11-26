import { useSeo } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SolidarityCta } from "@/components/sections/SolidarityCta";
import { Reveal, RevealPhoto } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { IMG, type ImageDef } from "@/content/images";
import { SITE } from "@/content/site";
import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";

const mail = (subject: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

interface Way {
  n: string;
  title: string;
  text: string[];
  cta: { label: string; href?: string; to?: string };
  image: ImageDef;
}

const WAYS: Way[] = [
  {
    n: "01",
    title: "Faire un don",
    text: [
      "Vous pouvez faire un don par virement ou par chèque à l'ordre de l'AOCFM. Pour recevoir le RIB de l'association, écrivez-nous : nous vous le ferons parvenir.",
      SITE.taxNote,
    ],
    cta: { label: "Demander les modalités de don", href: mail("Don à l'AOCFM") },
    image: IMG.girlPurple,
  },
  {
    n: "02",
    title: "Devenir bénévole",
    text: [
      "Les bénévoles sont essentiels : collectes, stands, marchés, logistique des envois… Chaque compétence renforce la capacité de l'association à remplir sa mission.",
    ],
    cta: { label: "Proposer mon aide", href: mail("Je souhaite devenir bénévole") },
    image: IMG.truckLoad,
  },
  {
    n: "03",
    title: "Devenir membre",
    text: ["Adhérer, c'est s'associer durablement à la mission. Le bulletin d'adhésion est disponible en téléchargement (PDF)."],
    cta: { label: "Télécharger le bulletin d'adhésion", href: SITE.membershipPdf },
    image: IMG.chapelInterior,
  },
  {
    n: "04",
    title: "Devenir partenaire",
    text: [
      "Entreprise, commune, paroisse, professionnel de santé ou fournisseur : un don de matériel, un relais, un mécénat. Parlons de ce qui est possible ensemble.",
    ],
    cta: { label: "Proposer un partenariat", href: mail("Partenariat avec l'AOCFM") },
    image: IMG.hospital1,
  },
  {
    n: "05",
    title: "Participer aux actions de solidarité",
    text: [
      "L'association propose à la vente de la vanille de Madagascar, des stylos, des tote bags, des porte-clefs, des verres… Retrouvez-la sur les marchés et à la sortie des messes.",
    ],
    cta: { label: "Nous demander les prochaines dates", href: mail("Prochaines actions de solidarité") },
    image: IMG.goodies,
  },
];

const FUNDS = [
  {
    title: "Foi",
    items: ["Un tabernacle pour l'église de Tavenina", "Installation électrique et sonorisation de l'église", "Missels", "Livres pour le catéchisme"],
  },
  {
    title: "Santé",
    items: [
      "Un monitoring cardiaque",
      "Du matériel obstétrical, deux pèse-bébés",
      "Du matériel pour l'aménagement des salles de soins",
      "Création d'un puits et de latrines",
      "Construction d'un incinérateur pour les déchets de soins",
    ],
  },
  {
    title: "Éducation",
    items: [
      "Restauration de l'école publique de Tavenina",
      "Latrines pour l'école catholique",
      "Matériel informatique, sonorisation, mobilier",
      "Manuels et fournitures scolaires",
      "Matériel périscolaire et sport",
    ],
  },
];

export default function Support() {
  useSeo(
    "Nous soutenir",
    "Faire un don, devenir bénévole, membre ou partenaire : toutes les façons de soutenir l'AOCFM et les communautés d'Antsakabary-Tavenina à Madagascar.",
  );
  return (
    <>
      <PageHero
        eyebrow="Nous soutenir"
        title="Chaque geste compte, de Levens à Tavenina."
        intro="Don, temps, compétences, matériel : il y a mille manières de prendre part à cette aventure humaine."
        image={IMG.kidsToys}
        position="50% 40%"
      />

      <section className="section bg-ivory" aria-labelledby="facons">
        <div className="container-x">
          <SectionHeading number="01" label="Cinq façons d'agir" title={<span id="facons">Choisissez votre manière de soutenir.</span>} />
          <ol className="mt-16 space-y-[clamp(4rem,8vw,8rem)]">
            {WAYS.map((w, i) => (
              <li key={w.n} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <RevealPhoto
                  image={w.image}
                  hoverZoom
                  sizes="(min-width:1024px) 45vw, 100vw"
                  className={cn("aspect-[4/3] lg:col-span-6", i % 2 === 1 && "lg:order-2")}
                />
                <Reveal className={cn("lg:col-span-5", i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
                  <p className="font-display text-[clamp(3.5rem,6vw,6rem)] leading-none text-champagne">{w.n}</p>
                  <h3 className="display-md mt-3 text-night">{w.title}</h3>
                  <div className="body-text mt-5 space-y-3 text-night/80">
                    {w.text.map((t) => (
                      <p key={t.slice(0, 20)}>{t}</p>
                    ))}
                  </div>
                  <div className="mt-8">
                    <Button href={w.cta.href} to={w.cta.to} variant={i === 0 ? "primary" : "outline"}>
                      {w.cta.label}
                    </Button>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-night text-ivory" aria-labelledby="financer">
        <div className="container-x">
          <SectionHeading light number="02" label="Ce que votre soutien rend possible" title={<span id="financer">Des besoins concrets, publiés par l'association.</span>} />
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {FUNDS.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.1} className="border-t border-champagne/60 pt-6">
                <h3 className="display-sm text-champagne">{f.title}</h3>
                <ul className="mt-5 space-y-3 text-[0.97rem] text-ivory/80">
                  {f.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-champagne" />
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <Link to="/actions" className="font-semibold text-champagne underline-offset-8 hover:underline">
              Découvrir les projets en détail →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section bg-sand" aria-label="Parole">
        <div className="container-x">
          <Reveal>
            <blockquote className="mx-auto max-w-4xl text-center">
              <p className="display-lg text-night">
                « Chaque fois que vous l'avez fait à l'un de ces plus petits de mes frères, c'est à moi que vous l'avez fait. »
              </p>
              <footer className="mono-label mt-6 text-champagne-dark">Évangile selon saint Matthieu, 25, 31-46</footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <SolidarityCta image={IMG.schoolFlag2} />
    </>
  );
}
