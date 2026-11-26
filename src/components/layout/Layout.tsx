import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();

  const scrollToHash = (delay = 0) => {
    const el = document.getElementById(hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), delay);
    return !!el;
  };

  // Ancre interne sur la page déjà affichée (ex. /engagements → /engagements#sante)
  useEffect(() => {
    if (hash) scrollToHash(50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash]);

  // Retour en haut une fois la page précédente disparue (ou ancre de la nouvelle page)
  const onExitComplete = () => {
    if (!hash || !scrollToHash(150)) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={onExitComplete}>
        <motion.main
          key={pathname}
          id="contenu"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  );
}
