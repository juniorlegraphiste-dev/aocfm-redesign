import { useSeo } from "@/lib/seo";
import { SITE } from "@/content/site";

const wrap = "container-x max-w-3xl pt-40 pb-24";
const h = "display-sm mt-12 text-night";
const p = "body-text mt-4 text-night/80";

export function LegalNotice() {
  useSeo("Mentions légales", "Mentions légales du site de l'AOCFM, Association d'Obédience Catholique Franco-Malgache.");
  return (
    <section className="bg-ivory">
      <div className={wrap}>
        <p className="eyebrow mb-5 text-champagne-dark">Informations</p>
        <h1 className="display-lg text-night">Mentions légales</h1>
        <h2 className={h}>Éditeur du site</h2>
        <p className={p}>
          {SITE.fullName} (AOCFM)
          <br />
          {SITE.address.street}, {SITE.address.city}, {SITE.address.country}
          <br />
          E-mail : <a className="font-semibold text-deep underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
        <h2 className={h}>Objet de l'association</h2>
        <p className={p}>{SITE.object}</p>
        <h2 className={h}>Photographies et contenus</h2>
        <p className={p}>
          Les photographies et les textes présentés proviennent des publications de l'association. Toute réutilisation nécessite l'accord préalable de l'AOCFM.
          Nous vous remercions de respecter la dignité des personnes photographiées.
        </p>
        <h2 className={h}>Dons</h2>
        <p className={p}>{SITE.taxNote} Les modalités de don sont communiquées par l'association sur demande.</p>
      </div>
    </section>
  );
}

export function PrivacyPolicy() {
  useSeo("Politique de confidentialité", "Politique de confidentialité du site de l'AOCFM : aucune base de données, aucun compte, aucune donnée enregistrée.");
  return (
    <section className="bg-ivory">
      <div className={wrap}>
        <p className="eyebrow mb-5 text-champagne-dark">Informations</p>
        <h1 className="display-lg text-night">Politique de confidentialité</h1>
        <h2 className={h}>Un site sans collecte de données</h2>
        <p className={p}>
          Ce site est un site vitrine statique : il ne dispose ni de base de données, ni de comptes utilisateurs, ni d'espace d'administration. Aucune donnée personnelle n'y est enregistrée.
        </p>
        <h2 className={h}>Formulaire de contact</h2>
        <p className={p}>
          Lorsque vous utilisez le formulaire, vos informations sont transmises uniquement par l'intermédiaire de votre propre application de messagerie, à destination de {SITE.email}.
          Elles servent exclusivement à répondre à votre demande.
        </p>
        <h2 className={h}>Services tiers</h2>
        <p className={p}>
          Les polices de caractères (Google Fonts), les photographies (serveurs d'images de l'association) et la carte (OpenStreetMap) sont chargées depuis des services externes,
          qui peuvent recevoir votre adresse IP lors du chargement de la page.
        </p>
        <h2 className={h}>Vos droits</h2>
        <p className={p}>
          Pour toute question relative à vos données ou pour exercer vos droits, écrivez-nous à {SITE.email}.
        </p>
      </div>
    </section>
  );
}
