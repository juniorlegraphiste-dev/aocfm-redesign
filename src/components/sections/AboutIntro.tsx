import { Reveal, RevealPhoto } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { IMG } from "@/content/images";
import { LANDMARKS } from "@/content/site";

export function AboutIntro() {
  return (
    <section id="qui-sommes-nous" className="section relative overflow-hidden bg-ivory" aria-labelledby="qui-titre">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Composition photographique asymétrique */}
        <div className="relative lg:col-span-6">
          <RevealPhoto
            image={IMG.churchMountains}
            sizes="(min-width:1024px) 48vw, 100vw"
            className="aspect-[4/5] w-[88%] sm:aspect-[5/6]"
            position="30% 50%"
          />
          <RevealPhoto
            image={IMG.lemurs}
            delay={0.2}
            sizes="(min-width:1024px) 22vw, 50vw"
            className="absolute -bottom-10 right-0 aspect-[3/4] w-[42%] border-[10px] border-ivory shadow-xl sm:w-[38%]"
          />
          <p className="mono-label absolute -left-1 top-6 hidden origin-top-left -rotate-90 translate-y-full text-night/50 xl:block">
            Tavenina · Antsakabary · Madagascar
          </p>
        </div>

        <div className="lg:col-span-6 lg:pl-14">
          <SectionHeading
            number="01"
            label="Qui sommes-nous ?"
            title={<span id="qui-titre">Une association, une mission, une espérance.</span>}
          />
          <Reveal delay={0.1} className="body-text mt-8 space-y-5 text-night/80">
            <p>
              L'Association d'Obédience Catholique Franco-Malgache est née d'une émotion profonde, en octobre 2025, à Tavenina, quand un
              groupe de paroissiens de Saint-Pons (diocèse de Nice) a découvert l'hôpital Saint-Fidèle et l'école publique du village.
            </p>
            <p>
              Sa mission : mobiliser des fonds et des ressources pour des actions humanitaires, en santé et en éducation, au profit du
              district missionnaire d'Antsakabary, dans le diocèse d'Ambanja. Franco-malgache par son nom comme par son cœur, l'AOCFM
              tisse un lien durable entre Levens et les villages de la Sofia.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            {/* <Button to="/a-propos" variant="primary">
              Découvrir notre histoire
            </Button> */}
            <Button to="#" variant="primary">
              Découvrir notre histoire
            </Button>
          </Reveal>
        </div>
      </div>

      {/* Repères authentiques */}
      <div className="container-x mt-[clamp(6rem,10vw,10rem)]">
        <div className="rule-gold mb-10" />
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {LANDMARKS.map((l, i) => (
            <Reveal key={l.value} delay={i * 0.08}>
              <dt className="font-display text-[clamp(2.3rem,4vw,4rem)] leading-none text-deep">{l.value}</dt>
              <dd className="mt-3 max-w-[16rem] text-[0.92rem] leading-snug text-night/70">{l.label}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
