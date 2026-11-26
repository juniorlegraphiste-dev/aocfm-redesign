import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/utils/cn";
import { Photo } from "./Photo";
import type { ImageDef } from "@/content/images";

const ease = [0.22, 1, 0.36, 1] as const;

/** Apparition progressive au défilement. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "article" | "p" | "span";
}) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </Tag>
  );
}

/** Photographie révélée au défilement, avec zoom doux. */
export function RevealPhoto({
  image,
  sizes,
  className,
  delay = 0,
  position,
  priority,
  hoverZoom = false,
}: {
  image: ImageDef;
  sizes?: string;
  className?: string;
  delay?: number;
  position?: string;
  priority?: boolean;
  hoverZoom?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
      className={cn("group relative overflow-hidden bg-sand", className)}
    >
      <Photo
        image={image}
        sizes={sizes}
        position={position}
        priority={priority}
        className={hoverZoom ? "transition-transform duration-[1200ms] ease-out group-hover:scale-105" : undefined}
      />
    </motion.div>
  );
}

/** Photographie avec parallaxe légère. */
export function ParallaxPhoto({
  image,
  className,
  strength = 8,
  sizes,
  priority,
  position,
}: {
  image: ImageDef;
  className?: string;
  strength?: number;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-night", className)}>
      <motion.div style={{ y, scale: 1 + (strength * 2.2) / 100 }} className="absolute inset-0">
        <Photo image={image} sizes={sizes ?? "100vw"} priority={priority} position={position} widths={[800, 1280, 1920, 2560]} />
      </motion.div>
    </div>
  );
}
