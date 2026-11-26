import { Link } from "react-router-dom";
import { LOGO_ID, imgUrl } from "@/content/images";
import { cn } from "@/utils/cn";

export function Logo({ light = false, className, compact = false }: { light?: boolean; className?: string; compact?: boolean }) {
  return (
    <Link to="/" aria-label="AOCFM — retour à l'accueil" className={cn("group flex items-center gap-3.5", className)}>
      <img
        src={imgUrl(LOGO_ID, 160, "png")}
        srcSet={`${imgUrl(LOGO_ID, 120, "png")} 1x, ${imgUrl(LOGO_ID, 240, "png")} 2x`}
        width={56}
        height={56}
        alt=""
        className="size-12 rounded-full object-contain shadow-[0_2px_14px_rgba(0,0,0,0.25)] transition-transform duration-500 group-hover:rotate-[8deg] sm:size-14"
      />
      <span className={cn("leading-none", compact && "hidden sm:block")}>
        <span className={cn("block font-display text-[1.7rem] tracking-wide", light ? "text-ivory" : "text-night")}>AOCFM</span>
        <span
          className={cn(
            "mt-1 hidden text-[0.62rem] font-semibold uppercase tracking-[0.2em] sm:block",
            light ? "text-champagne" : "text-champagne-dark",
          )}
        >
          Foi · Santé · Éducation
        </span>
      </span>
    </Link>
  );
}
