import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { ParallaxPhoto } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { IMG } from "@/content/images";

const ease = [0.22, 1, 0.36, 1] as const;
const words = ["Ensemble,", "faisons", "grandir", "l'espérance."];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-night text-ivory" aria-labelledby="hero-titre">
      <ParallaxPhoto image={IMG.schoolFlag} strength={6} priority position="50% 40%" className="absolute inset-0 -z-10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/45 to-night/30" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night/70 via-night/20 to-transparent" />

      <div className="container-x pb-[clamp(6rem,11vw,9rem)] pt-44">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="eyebrow mb-8 flex max-w-xl items-start gap-4 leading-relaxed text-champagne"
        >
          Association d'Obédience Catholique Franco-Malgache
        </motion.p>

        <h1 id="hero-titre" className="display-xl max-w-5xl">
          <span className="sr-only">Ensemble, faisons grandir l'espérance.</span>
          <span aria-hidden>
            {words.map((w, i) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.35 + i * 0.12, ease }}
                >
                  {i === 3 ? <em className="italic text-champagne">{w}</em> : w}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease }}
          className="lead mt-8 max-w-2xl text-ivory/90"
        >
          Unis par la foi et la solidarité, nous agissons pour améliorer les conditions de vie des communautés à Madagascar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease }}
          className="mt-10 flex flex-wrap gap-4"
        >
          {/* <Button to="/a-propos" variant="gold">
            Découvrir notre mission
          </Button>
          <Button to="/soutenir" variant="outlineLight">
            Soutenir nos actions
          </Button> */}
          <Button to="#" variant="gold">
            Découvrir notre mission
          </Button>
          <Button to="#" variant="outlineLight">
            Soutenir nos actions
          </Button>
        </motion.div>
      </div>

      <motion.a
        href="#qui-sommes-nous"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("qui-sommes-nous")?.scrollIntoView({ behavior: "smooth" });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        aria-label="Faire défiler vers le contenu"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/80 transition-colors hover:text-champagne md:flex"
      >
        <span className="mono-label uppercase tracking-[0.25em]">Défiler</span>
        <span className="relative block h-12 w-px overflow-hidden bg-ivory/25">
          <motion.span
            className="absolute inset-x-0 top-0 h-5 bg-champagne"
            animate={{ y: [-20, 48] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <ArrowDown aria-hidden className="sr-only" />
      </motion.a>
    </section>
  );
}
