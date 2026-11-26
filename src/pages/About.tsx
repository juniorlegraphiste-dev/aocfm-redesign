import { useSeo } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SolidarityCta } from "@/components/sections/SolidarityCta";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { Reveal, RevealPhoto, ParallaxPhoto } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Heading";
import { Button, TextLink } from "@/components/ui/Button";
import { IMG } from "@/content/images";
import { PRINCIPLES, SITE, TEAM, TIMELINE } from "@/content/site";

export default function About() {
  useSeo(
    "L'association",
    "Histoire, mission, vision et valeurs de l'AOCFM, association d'obédience catholique franco-malgache née en octobre 2025 à Tavenina (Madagascar).",
    "https://static.wixstatic.com/media/5a5f2d_a6c7808ce08542f7901a078e366f5ccc~mv2.jpg/v1/fit/w_1200,h_1200,q_80/aocfm.jpg",
  );
  return (
    <>
      <PageHero
        eyebrow="L'association"
        title={<>Née d'une rencontre, portée par l'espérance.</>}
        intro="Association d'Obédience Catholique Franco-Malgache : une association catholique à vocation caritative et humanitaire."
        image={IMG.churchMountains}
        position="50% 60%"
      />

      {/* Présentation */}
      <section className="section bg-ivory" aria-labelledby="presentation">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <SectionHeading number="01" label="Présentation" title={<span id="presentation">Une association au service d'un district missionnaire.</span>} className="lg:col-span-6" />
          <div className="body-text space-y-6 text-night/80 lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="font-display text-[clamp(1.35rem,1.4vw+0.9rem,2rem)] leading-snug text-deep">{SITE.object}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                L'AOCFM organise ses engagements autour de trois domaines — la foi, la santé et l'éducation — et soutient la paroisse
                Sainte-Croix, l'hôpital Saint-Fidèle d'Antsakabary et les établissements scolaires de Tavenina.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                Son siège est à Levens, dans les Alpes-Maritimes. Elle s'appuie sur des bénévoles en France et sur des relais sur place,
                en lien avec le diocèse d'Ambanja.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Histoire */}
      <section className="section relative overflow-hidden bg-night text-ivory" aria-labelledby="histoire">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <SectionHeading light number="02" label="Notre histoire" className="lg:col-span-7" title={<span id="histoire">La genèse de l'AOCFM, un voyage humain.</span>} />
            <Reveal className="lg:col-span-5">
              <p className="lead text-ivory/80">
                « L'aventure n'est pas née d'une idée abstraite, mais d'une émotion profonde, d'une conviction forgée sur les routes de
                l'impossible et au contact d'un peuple extraordinaire. »
              </p>
            </Reveal>
          </div>

          <div className="mt-20 grid gap-14 lg:grid-cols-12">
            <div className="space-y-16 lg:col-span-7">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.title} className="grid gap-4 border-t border-ivory/15 pt-8 sm:grid-cols-[9rem_1fr] sm:gap-8">
                  <p className="mono-label text-champagne">
                    {String(i + 1).padStart(2, "0")} · {t.date}
                  </p>
                  <div>
                    <h3 className="display-sm">{t.title}</h3>
                    <p className="mt-3 text-[1.02rem] leading-relaxed text-ivory/75">{t.text}</p>
                  </div>
                </Reveal>
              ))}
              <Reveal>
                <TextLink to="/actualites/naissance-de-l-association" light>
                  Lire le récit complet
                </TextLink>
              </Reveal>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:self-start">
              <RevealPhoto image={IMG.nightCrowd} sizes="(min-width:1024px) 20vw, 50vw" className="aspect-[3/4]" />
              <RevealPhoto image={IMG.sunset} delay={0.15} sizes="(min-width:1024px) 20vw, 50vw" className="mt-12 aspect-[3/4]" />
              <RevealPhoto image={IMG.hut} delay={0.25} sizes="(min-width:1024px) 40vw, 100vw" className="col-span-2 aspect-[16/10]" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-sand" aria-labelledby="mission">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow mb-5 text-champagne-dark">03 — Notre mission</p>
            <h2 id="mission" className="display-md text-night">
              Mobiliser des fonds et des ressources pour des actions humanitaires.
            </h2>
            <p className="body-text mt-6 text-night/80">
              Collecter, acheter et acheminer du matériel médical et scolaire, soutenir la rénovation des écoles, accompagner la vie
              paroissiale : chaque action est menée au profit du district missionnaire d'Antsakabary, dans le diocèse d'Ambanja.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-5 text-champagne-dark">04 — Notre vision</p>
            <h2 className="display-md text-night">Des communautés qui apprennent, se soignent et espèrent.</h2>
            <p className="body-text mt-6 text-night/80">
              Faire en sorte que l'école, l'hôpital et la paroisse d'Antsakabary-Tavenina disposent des moyens de leur mission, dans le
              partage, la joie et l'espérance qui caractérisent, disent les voyageurs, les habitants de Tavenina.
            </p>
          </Reveal>
        </div>
      </section>

      <ValuesSection tone="white" />

      {/* Engagement franco-malgache */}
      <section className="relative isolate overflow-hidden bg-night text-ivory" aria-labelledby="franco">
        <div className="grid lg:grid-cols-2">
          <ParallaxPhoto image={IMG.schoolFlag2} strength={6} className="min-h-[26rem] lg:min-h-[44rem]" sizes="50vw" />
          <div className="section container-x !mx-0 !w-auto lg:pl-[clamp(3rem,6vw,7rem)] lg:pr-[clamp(2rem,6vw,7rem)]">
            <SectionHeading light number="05" label="Engagement franco-malgache" as="h2" title={<span id="franco">Un lien entre Levens et la Sofia.</span>} />
            <Reveal className="body-text mt-8 space-y-5 text-ivory/80">
              <p>
                Le nom l'annonce : l'AOCFM est franco-malgache. En France, ses bénévoles organisent collectes, marchés et rencontres
                avec les paroisses de la région de Nice. À Madagascar, des bénévoles et des religieuses réceptionnent, acheminent et répartissent le matériel.
              </p>
              <p>Les trois principes qui guident ce travail commun :</p>
            </Reveal>
            <ul className="mt-6 space-y-6">
              {PRINCIPLES.map((p) => (
                <Reveal as="li" key={p.title} className="border-l border-champagne pl-5">
                  <h3 className="display-sm text-champagne">{p.title}</h3>
                  <p className="mt-1 text-[0.97rem] leading-relaxed text-ivory/75">{p.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="section bg-ivory" aria-labelledby="equipe">
        <div className="container-x">
          <SectionHeading number="06" label="Les membres" title={<span id="equipe">Celles et ceux qui font vivre l'association.</span>} />
          <ul className="mt-14 grid gap-px overflow-hidden border border-night/10 bg-night/10 sm:grid-cols-2">
            {TEAM.map((m) => (
              <Reveal as="li" key={m.name} className="bg-ivory p-8 sm:p-10">
                <h3 className="display-sm text-night">{m.name}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-night/70">{m.role}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10 flex flex-wrap items-center gap-6">
            <p className="max-w-xl text-night/70">
              Les portraits de l'équipe en France et à Madagascar sont présentés sur le site historique de l'association.
            </p>
            <Button href={SITE.membersPage} variant="outline">
              Voir l'équipe
            </Button>
          </Reveal>
        </div>
      </section>

      <SolidarityCta image={IMG.pupilsDesk} />
    </>
  );
}
