import { useState } from "react";
import { cn } from "@/utils/cn";
import { FALLBACK_SRC, imgSrcSet, imgUrl, type ImageDef } from "@/content/images";

interface PhotoProps {
  image: ImageDef;
  sizes?: string;
  widths?: number[];
  priority?: boolean;
  className?: string;
  alt?: string;
  /** position de l'objet dans le cadre, ex. "50% 30%" */
  position?: string;
}

/** Photographie responsive : srcset, chargement différé, image de remplacement locale. */
export function Photo({
  image,
  sizes = "100vw",
  widths = [480, 800, 1200, 1800],
  priority = false,
  className,
  alt,
  position,
}: PhotoProps) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      src={failed ? FALLBACK_SRC : imgUrl(image.id, widths[Math.min(2, widths.length - 1)])}
      srcSet={failed ? undefined : imgSrcSet(image.id, widths)}
      sizes={sizes}
      alt={alt ?? image.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      style={position ? { objectPosition: position } : undefined}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
