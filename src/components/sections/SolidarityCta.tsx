import { Reveal, ParallaxPhoto } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import type { ImageDef } from "@/content/images";
import { IMG } from "@/content/images";
import { SITE } from "@/content/site";

/** Grande section d'appel à la solidarité : fond bleu nuit et photographie immersive. */
export function SolidarityCta({
  image = IMG.pupilsDesk,
  title = "Chaque geste de solidarité peut changer une vie.",
  text = "Ensemble, poursuivons notre engagement auprès des communautés qui ont besoin de notre soutien.",
}: {
  image?: ImageDef;
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-night py-[clamp(6rem,13vw,13rem)] text-ivory" aria-labelledby="cta-titre">
      <ParallaxPhoto image={image} strength={9} className="absolute inset-0 -z-10 opacity-45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/60 to-night" />
      <div className="container-x text-center">
        <Reveal>
          <p className="eyebrow mb-7 text-champagne">Nous soutenir</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 id="cta-titre" className="display-xl mx-auto max-w-5xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="lead mx-auto mt-8 max-w-2xl text-ivory/85">{text}</p>
        </Reveal>
        <Reveal delay={0.3} className="mt-11 flex flex-wrap items-center justify-center gap-4">
          {/* <Button to="/soutenir" variant="gold">
            Nous soutenir
          </Button> */}
          <Button to="/#" variant="gold">
            Nous soutenir
          </Button>
          <Button href={`mailto:${SITE.email}`} variant="outlineLight">
            Nous écrire
          </Button>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="mono-label mt-10 text-ivory/60">{SITE.taxNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
