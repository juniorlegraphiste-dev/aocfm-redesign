import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV } from "@/content/site";
import { Logo } from "./Logo";
import { cn } from "@/utils/cn";

const SOLID_ROUTES = ["/mentions-legales", "/confidentialite"];

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const known = [...NAV.map((n) => n.to), "/soutenir"];
  const solidPage =
    SOLID_ROUTES.includes(pathname) ||
    !(known.includes(pathname) || pathname.startsWith("/actualites/"));

  const solid = scrolled || solidPage || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-[100] rounded bg-champagne px-4 py-2 font-semibold text-night focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Aller au contenu
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solid
            ? "bg-ivory/92 shadow-[0_1px_0_rgba(20,43,69,0.08)] backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div
          className={cn(
            "container-x flex items-center justify-between transition-all duration-500",
            solid ? "h-[4.5rem]" : "h-24",
          )}
        >
          <Logo light={!solid} />

          {/* Navigation desktop désactivée */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 xl:flex"
          >
            {NAV.map((item) => (
              <span
                key={item.to}
                aria-disabled="true"
                className={cn(
                  "relative cursor-default select-none px-3 py-2 text-[0.9rem] font-medium",
                  solid ? "text-night/80" : "text-ivory/85",
                )}
              >
                {item.label}
              </span>
            ))}

            <span
              aria-disabled="true"
              className={cn(
                "ml-4 inline-flex cursor-default select-none items-center rounded-full px-5 py-2 text-sm font-semibold",
                solid ? "bg-night text-ivory" : "bg-champagne text-night",
              )}
            >
              Nous soutenir
            </span>
          </nav>

          {/* Bouton du menu mobile conservé */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className={cn(
              "relative z-[60] inline-flex size-12 items-center justify-center rounded-full border transition-colors xl:hidden",
              solid
                ? "border-night/20 text-night"
                : "border-ivory/40 text-ivory",
              open && "border-night/20 bg-ivory text-night hover:bg-night/5",
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 3rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-night px-[clamp(1.25rem,6vw,3rem)] pb-10 pt-28 xl:hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer le menu"
              className="absolute right-[clamp(1.25rem,6vw,3rem)] top-24 z-[56] inline-flex size-12 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory/10"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <nav
              aria-label="Navigation mobile"
              className="flex flex-1 flex-col justify-center gap-1"
            >
              {[...NAV, { to: "/soutenir", label: "Nous soutenir" }].map(
                (item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.25 + i * 0.05,
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span
                      aria-disabled="true"
                      className="flex cursor-default select-none items-baseline gap-4 border-b border-ivory/10 py-3 font-display text-[clamp(1.7rem,6vw,2.6rem)] text-ivory"
                    >
                      <span className="mono-label text-champagne/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </span>
                  </motion.div>
                ),
              )}
            </nav>

            <p className="mono-label mt-8 text-ivory/60">
              Association d'Obédience Catholique Franco-Malgache
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
