import { useSeo } from "@/lib/seo";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  useSeo("Page introuvable", "Cette page n'existe pas ou a été déplacée.");
  return (
    <section className="flex min-h-[80svh] items-center bg-ivory pt-32">
      <div className="container-x text-center">
        <p className="eyebrow text-champagne-dark">Erreur 404</p>
        <h1 className="display-xl mt-5 text-night">Cette page s'est égarée en chemin.</h1>
        <p className="lead mx-auto mt-6 max-w-xl text-night/70">Comme un camion sur la piste de Tavenina : revenons sur la route principale.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="/" variant="primary">
            Retour à l'accueil
          </Button>
          <Button to="/contact" variant="outline">
            Nous contacter
          </Button>
        </div>
      </div>
    </section>
  );
}
