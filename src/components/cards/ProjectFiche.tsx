import { useState } from "react";
import { MapPin } from "lucide-react";
import type { Project } from "@/content/projects";
import { CATEGORY_LABEL } from "@/content/projects";
import type { GalleryItem } from "@/content/gallery";
import { Reveal, RevealPhoto } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Lightbox } from "@/components/gallery/Lightbox";
import { cn } from "@/utils/cn";

export function ProjectFiche({ project: p, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const flip = index % 2 === 1;
  const viewerItems: GalleryItem[] = [p.image, ...p.gallery].map((image) => ({
    image,
    category: CATEGORY_LABEL[p.category],
    album: p.place,
    caption: p.title,
  }));

  return (
    <article id={p.slug} className="scroll-mt-24 border-t border-night/15 py-[clamp(3.5rem,7vw,6.5rem)]" aria-labelledby={`h-${p.slug}`}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className={cn("lg:col-span-7", flip && "lg:order-2")}>
          <RevealPhoto image={p.image} hoverZoom sizes="(min-width:1024px) 58vw, 100vw" className="aspect-[4/3]" />
          {p.gallery.length > 0 && (
            <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4">
              {p.gallery.slice(0, 4).map((g, k) => (
                <li key={g.id}>
                  <button
                    type="button"
                    onClick={() => setOpen(k + 1)}
                    aria-label={`Agrandir la photographie ${k + 2} : ${p.title}`}
                    className="group block aspect-square w-full overflow-hidden bg-sand"
                  >
                    <Photo image={g} widths={[300, 500, 800]} sizes="20vw" className="transition-transform duration-700 group-hover:scale-110" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Reveal className={cn("lg:col-span-5", flip && "lg:order-1")}>
          <p className="mono-label mb-4 flex flex-wrap items-center gap-3 text-champagne-dark">
            <span className="uppercase tracking-[0.16em]">{CATEGORY_LABEL[p.category]}</span>
            <span aria-hidden className="h-px w-6 bg-current opacity-60" />
            <span>{String(index + 1).padStart(2, "0")}</span>
          </p>
          <h3 id={`h-${p.slug}`} className="display-md text-night">
            {p.title}
          </h3>
          <p className="mt-4 flex items-start gap-2.5 text-[0.95rem] text-night/70">
            <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-sage" />
            {p.place}
          </p>
          <p className="mono-label mt-5 inline-block rounded-full border border-sage/50 bg-sage/10 px-4 py-1.5 text-[#3e5a46]">
            {p.status}
          </p>
          <div className="body-text mt-7 space-y-4 text-night/80">
            {p.body.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
          {p.needs && (
            <div className="mt-8">
              <h4 className="eyebrow mb-4 text-night/60">Besoins identifiés</h4>
              <ul className="space-y-2.5">
                {p.needs.map((n) => (
                  <li key={n} className="flex gap-3 text-[0.97rem] text-night/80">
                    <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-champagne" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>
      </div>
      <Lightbox items={viewerItems} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </article>
  );
}
