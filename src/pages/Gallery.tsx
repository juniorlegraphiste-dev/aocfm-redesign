import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useSeo } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SolidarityCta } from "@/components/sections/SolidarityCta";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { Lightbox } from "@/components/gallery/Lightbox";
import { GALLERY, GALLERY_ALBUMS, GALLERY_CATEGORIES } from "@/content/gallery";
import { IMG } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/utils/cn";

const chip = (active: boolean) =>
  cn(
    "mono-label rounded-full border px-5 py-2.5 uppercase tracking-[0.12em] transition-colors",
    active ? "border-night bg-night text-ivory" : "border-night/25 text-night hover:border-night",
  );

export default function Gallery() {
  useSeo("Galerie photos", "Madagascar, communautés, églises, écoles, hôpital et missions : les photographies de l'AOCFM.");
  const [category, setCategory] = useState<string>("Toutes");
  const [album, setAlbum] = useState<string>("Tous");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(
    () => GALLERY.filter((g) => (category === "Toutes" || g.category === category) && (album === "Tous" || g.album === album)),
    [category, album],
  );

  return (
    <>
      <PageHero
        eyebrow="Galerie"
        title="Madagascar, regards et lumières."
        intro="Des visages, des classes, des chapelles et des routes : les photographies prises par les bénévoles de l'association."
        image={IMG.lemurs}
        position="50% 35%"
      />
      <section className="section bg-ivory" aria-label="Photographies">
        <div className="container-x">
          {/* Albums */}
          <h2 className="eyebrow mb-5 text-champagne-dark">Albums</h2>
          <ul className="hide-scrollbar -mx-1 flex gap-4 overflow-x-auto px-1 pb-4">
            {[{ name: "Tous", cover: IMG.schoolFlag, count: GALLERY.length }, ...GALLERY_ALBUMS.map((a) => {
              const its = GALLERY.filter((g) => g.album === a);
              return { name: a as string, cover: its[0].image, count: its.length };
            })].map((a) => (
              <li key={a.name} className="shrink-0">
                <button
                  onClick={() => setAlbum(a.name)}
                  aria-pressed={album === a.name}
                  className={cn(
                    "group w-44 text-left transition-opacity",
                    album !== "Tous" && album !== a.name && "opacity-60 hover:opacity-100",
                  )}
                >
                  <span className={cn("block aspect-[4/3] overflow-hidden border-2 transition-colors", album === a.name ? "border-champagne" : "border-transparent")}>
                    <Photo image={a.cover} widths={[300, 500]} sizes="176px" className="transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <span className="mt-2 block text-[0.9rem] font-semibold leading-tight text-night">{a.name}</span>
                  <span className="mono-label text-night/55">{a.count} photos</span>
                </button>
              </li>
            ))}
          </ul>

          {/* Catégories */}
          <h2 className="eyebrow mb-4 mt-10 text-champagne-dark">Catégories</h2>
          <div className="mb-14 flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
            {["Toutes", ...GALLERY_CATEGORIES].map((c) => (
              <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c} className={chip(category === c)}>
                {c}
              </button>
            ))}
          </div>

          <p className="mono-label mb-6 text-night/60" aria-live="polite">
            {items.length} photographie{items.length > 1 ? "s" : ""}
          </p>

          <AnimatePresence mode="wait">
            {items.length > 0 ? (
              <MasonryGallery key={`${category}-${album}`} items={items} onOpen={setOpen} />
            ) : (
              <p key="empty" className="py-20 text-center text-night/60">
                Aucune photographie pour cette combinaison. Essayez une autre catégorie.
              </p>
            )}
          </AnimatePresence>
        </div>
        <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      </section>
      <SolidarityCta image={IMG.kidsToys} />
    </>
  );
}
