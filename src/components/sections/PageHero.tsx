import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ParallaxPhoto } from "@/components/ui/Reveal";
import type { ImageDef } from "@/content/images";

const ease = [0.22, 1, 0.36, 1] as const;

/** Hero photographique des pages intérieures. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  position,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  image: ImageDef;
  position?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-night text-ivory">
      <ParallaxPhoto image={image} strength={7} priority position={position} className="absolute inset-0 -z-10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/55 to-night/35" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night/60 to-transparent" />
      <div className="container-x pb-[clamp(3.5rem,8vw,7rem)] pt-40">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="eyebrow mb-6 flex items-center gap-3 text-champagne"
        >
          <span aria-hidden className="h-px w-10 bg-champagne" />
          {eyebrow}
        </motion.p>
        <div className="overflow-hidden pb-2">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="display-xl max-w-5xl"
          >
            {title}
          </motion.h1>
        </div>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="lead mt-7 max-w-2xl text-ivory/85"
          >
            {intro}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-9"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
