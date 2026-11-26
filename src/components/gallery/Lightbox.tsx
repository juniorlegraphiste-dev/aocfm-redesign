import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/content/gallery";
import { FALLBACK_SRC, imgSrcSet, imgUrl } from "@/content/images";

/** Visionneuse plein écran : clavier (← → Échap), balayage tactile, légende. */
export function Lightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const [dir, setDir] = useState(1);
  const [failed, setFailed] = useState(false);

  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      setDir(d);
      setFailed(false);
      onChange((index + d + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [open, go, onClose]);

  const item = index !== null ? items[index] : null;
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80) go(1);
    else if (info.offset.x > 80) go(-1);
  };

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Visionneuse photographique"
          className="fixed inset-0 z-[90] flex flex-col bg-night/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-5 py-4 text-ivory sm:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="mono-label text-ivory/70" aria-live="polite">
              {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Fermer la visionneuse"
              className="inline-flex size-11 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:bg-ivory hover:text-night"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20">
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.figure
                key={item.image.id}
                custom={dir}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                initial={{ opacity: 0, x: dir * 60, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -60, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full max-w-full cursor-grab flex-col items-center active:cursor-grabbing"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={failed ? FALLBACK_SRC : imgUrl(item.image.id, 1800)}
                  srcSet={failed ? undefined : imgSrcSet(item.image.id, [1200, 1800, 2400])}
                  sizes="100vw"
                  alt={item.image.alt}
                  draggable={false}
                  onError={() => setFailed(true)}
                  className="max-h-[calc(100svh-12rem)] max-w-full select-none rounded-sm object-contain shadow-2xl"
                />
                <figcaption className="mt-5 max-w-2xl text-center text-ivory">
                  <span className="display-sm block">{item.caption}</span>
                  <span className="mono-label mt-2 block text-champagne">
                    {item.category} · {item.album}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Photographie précédente"
              className="absolute left-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-night sm:left-6"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Photographie suivante"
              className="absolute right-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-night sm:right-6"
            >
              <ChevronRight className="size-6" />
            </button>
          </div>
          <div className="h-6" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
