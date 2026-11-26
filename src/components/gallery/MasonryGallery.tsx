import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import type { GalleryItem } from "@/content/gallery";
import { ratioOf } from "@/content/images";
import { Photo } from "@/components/ui/Photo";

/** Grille masonry asymétrique : proportions variées, zoom doux, légende au survol. */
export function MasonryGallery({ items, onOpen }: { items: GalleryItem[]; onOpen: (i: number) => void }) {
  return (
    <ul className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3 2xl:columns-4">
      {items.map((it, i) => (
        <motion.li
          key={it.image.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ duration: 0.7, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 break-inside-avoid sm:mb-5"
        >
          <button
            type="button"
            onClick={() => onOpen(i)}
            aria-label={`Agrandir : ${it.caption}`}
            className="group relative block w-full overflow-hidden bg-sand text-left"
            style={{ aspectRatio: ratioOf(it.image.o) }}
          >
            <Photo
              image={it.image}
              sizes="(min-width:1536px) 24vw, (min-width:1024px) 32vw, (min-width:640px) 48vw, 100vw"
              widths={[400, 700, 1000]}
              className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <span className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-3 p-4 text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <span>
                <span className="mono-label block text-champagne">{it.category}</span>
                <span className="mt-1 block text-[0.95rem] font-semibold leading-snug">{it.caption}</span>
              </span>
              <Expand aria-hidden className="size-5 shrink-0" />
            </span>
          </button>
        </motion.li>
      ))}
    </ul>
  );
}
