import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Mail, MapPin, AlertCircle } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
} from "@/components/ui/SocialIcons";
import { IMG } from "@/content/images";
import { SITE } from "@/content/site";
import { cn } from "@/utils/cn";

type Fields = {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
};
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2)
    e.name = "Merci d'indiquer votre nom et prénom.";
  if (!EMAIL_RE.test(v.email.trim()))
    e.email = "Merci d'indiquer une adresse e-mail valide.";
  if (v.subject.trim().length < 3) e.subject = "Merci d'indiquer un sujet.";
  if (v.message.trim().length < 10)
    e.message = "Votre message doit comporter au moins 10 caractères.";
  if (!v.consent)
    e.consent =
      "Merci d'accepter l'utilisation de ces informations pour répondre à votre message.";
  return e;
}

const input =
  "w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-[1.02rem] text-night placeholder:text-night/40 transition-colors focus:outline-none focus:ring-0";

export default function Contact() {
  useSeo(
    "Contact",
    "Écrire à l'AOCFM : coordonnées officielles, formulaire de contact, réseaux sociaux et localisation à Levens (Alpes-Maritimes).",
  );
  const [v, setV] = useState<Fields>({
    name: "",
    email: "",
    subject: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = <K extends keyof Fields>(k: K, val: Fields[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const body = `${v.message.trim()}\n\n— ${v.name.trim()} (${v.email.trim()})`;
    // Aucun serveur ni base de données : le message est transmis via le client de messagerie de l'expéditeur.
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(v.subject.trim())}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = (id: keyof Fields, label: string, el: React.ReactNode) => (
    <div>
      <label
        htmlFor={`f-${id}`}
        className="mono-label uppercase tracking-[0.14em] text-night/70"
      >
        {label}
      </label>
      {el}
      <AnimatePresence>
        {errors[id] && (
          <motion.p
            id={`e-${id}`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 flex items-start gap-2 text-sm font-medium text-[#a1362b]"
          >
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
            {errors[id]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  const common = (id: keyof Fields) => ({
    id: `f-${id}`,
    name: id,
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? `e-${id}` : undefined,
    className: cn(
      input,
      errors[id]
        ? "border-[#a1362b]"
        : "border-night/25 focus:border-champagne-dark",
    ),
  });

  /* const socials = [
    { href: SITE.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: SITE.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: SITE.social.tiktok, label: "TikTok", Icon: TikTokIcon },
  ]; */

  const socials = [
    { label: "Facebook", Icon: FacebookIcon },
    { label: "Instagram", Icon: InstagramIcon },
    { label: "TikTok", Icon: TikTokIcon },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Écrivez-nous."
        intro="Une question, un projet, une envie de soutenir ? L'équipe de l'AOCFM vous lit."
        image={IMG.levens}
        position="50% 60%"
      />

      <section className="section bg-ivory" aria-label="Contact">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Coordonnées */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-5 text-champagne-dark">
                Coordonnées officielles
              </p>
              <h2 className="display-md text-night">{SITE.fullName}</h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 space-y-8">
              <p className="flex gap-4">
                <Mail
                  aria-hidden
                  className="mt-1 size-5 shrink-0 text-champagne-dark"
                />
                <span>
                  <span className="mono-label block uppercase tracking-[0.16em] text-night/55">
                    E-mail
                  </span>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all text-lg font-semibold text-deep hover:text-champagne-dark"
                  >
                    {SITE.email}
                  </a>
                </span>
              </p>
              <p className="flex gap-4">
                <MapPin
                  aria-hidden
                  className="mt-1 size-5 shrink-0 text-champagne-dark"
                />
                <span>
                  <span className="mono-label block uppercase tracking-[0.16em] text-night/55">
                    Adresse postale
                  </span>
                  <span className="text-lg">
                    {SITE.address.street}
                    <br />
                    {SITE.address.city}, {SITE.address.country}
                  </span>
                </span>
              </p>
              <p className="flex gap-4">
                <Clock
                  aria-hidden
                  className="mt-1 size-5 shrink-0 text-champagne-dark"
                />
                <span>
                  <span className="mono-label block uppercase tracking-[0.16em] text-night/55">
                    Informations pratiques
                  </span>
                  <span className="text-[1.02rem] text-night/80">
                    L'association est animée par des bénévoles : le plus simple
                    est de nous écrire. Bulletin d'adhésion et RIB sont envoyés
                    sur demande.
                  </span>
                </span>
              </p>
              <div>
                <p className="mono-label mb-3 uppercase tracking-[0.16em] text-night/55">
                  Réseaux sociaux
                </p>
                <ul className="flex gap-3">
                  {/*  {socials.map(({ href, label, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} (nouvelle fenêtre)`}
                        className="inline-flex size-12 items-center justify-center rounded-full border border-night/20 text-night transition-all duration-300 hover:-translate-y-0.5 hover:border-night hover:bg-night hover:text-ivory"
                      >
                        <Icon className="size-5" />
                      </a>
                    </li>
                  ))} */}
                  {socials.map(({ label, Icon }) => (
                    <li key={label}>
                      <span
                        role="img"
                        aria-label={label}
                        className="inline-flex size-12 items-center justify-center rounded-full border border-night/20 text-night"
                      >
                        <Icon className="size-5" />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Formulaire */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative bg-white p-7 shadow-[0_30px_80px_-40px_rgba(20,43,69,0.35)] sm:p-12">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="ok"
                    role="status"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-10 text-center"
                  >
                    <CheckCircle2
                      aria-hidden
                      className="mx-auto size-14 text-sage"
                      strokeWidth={1.3}
                    />
                    <h3 className="display-md mt-6 text-night">
                      Merci, {v.name.split(" ")[0]} !
                    </h3>
                    <p className="body-text mx-auto mt-4 max-w-md text-night/75">
                      Votre application de messagerie s'est ouverte avec votre
                      message prêt à partir vers {SITE.email}. Il ne reste qu'à
                      l'envoyer.
                    </p>
                    <p className="mx-auto mt-3 max-w-md text-sm text-night/60">
                      Rien ne s'ouvre ? Écrivez-nous directement à{" "}
                      <a
                        className="font-semibold text-deep underline"
                        href={`mailto:${SITE.email}`}
                      >
                        {SITE.email}
                      </a>
                      .
                    </p>
                    <div className="mt-8">
                      <Button
                        variant="outline"
                        arrow={false}
                        onClick={() => {
                          setSent(false);
                          setV({
                            name: "",
                            email: "",
                            subject: "",
                            message: "",
                            consent: false,
                          });
                        }}
                      >
                        Écrire un autre message
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    noValidate
                    exit={{ opacity: 0 }}
                    className="space-y-8"
                  >
                    <h2 className="display-md text-night">
                      Envoyer un message
                    </h2>
                    <div className="grid gap-8 sm:grid-cols-2">
                      {field(
                        "name",
                        "Nom, prénom",
                        <input
                          {...common("name")}
                          type="text"
                          autoComplete="name"
                          value={v.name}
                          onChange={(e) => set("name", e.target.value)}
                          placeholder="Votre nom et prénom"
                        />,
                      )}
                      {field(
                        "email",
                        "E-mail",
                        <input
                          {...common("email")}
                          type="email"
                          autoComplete="email"
                          value={v.email}
                          onChange={(e) => set("email", e.target.value)}
                          placeholder="vous@exemple.fr"
                        />,
                      )}
                    </div>
                    {field(
                      "subject",
                      "Sujet",
                      <input
                        {...common("subject")}
                        type="text"
                        value={v.subject}
                        onChange={(e) => set("subject", e.target.value)}
                        placeholder="Don, adhésion, bénévolat, partenariat…"
                      />,
                    )}
                    {field(
                      "message",
                      "Votre message",
                      <textarea
                        {...common("message")}
                        rows={5}
                        value={v.message}
                        onChange={(e) => set("message", e.target.value)}
                        placeholder="Écrivez votre message ici…"
                      />,
                    )}
                    <div>
                      <label className="flex cursor-pointer items-start gap-3 text-[0.92rem] text-night/75">
                        <input
                          id="f-consent"
                          type="checkbox"
                          checked={v.consent}
                          onChange={(e) => set("consent", e.target.checked)}
                          aria-invalid={!!errors.consent}
                          aria-describedby={
                            errors.consent ? "e-consent" : undefined
                          }
                          className="mt-1 size-4 shrink-0 accent-deep"
                        />
                        J'accepte que ces informations servent uniquement à
                        répondre à ma demande. Aucune donnée n'est enregistrée
                        sur ce site.
                      </label>
                      {errors.consent && (
                        <p
                          id="e-consent"
                          role="alert"
                          className="mt-2 flex gap-2 text-sm font-medium text-[#a1362b]"
                        >
                          <AlertCircle
                            aria-hidden
                            className="mt-0.5 size-4 shrink-0"
                          />
                          {errors.consent}
                        </p>
                      )}
                    </div>
                    <Button type="submit" variant="primary">
                      Envoyer le message
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Localisation */}
      <section className="bg-sand" aria-labelledby="localisation">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-4 text-champagne-dark">Localisation</p>
            <h2 id="localisation" className="display-md text-night">
              Levens, Alpes-Maritimes.
            </h2>
            <p className="mt-5 text-night/75">
              {SITE.address.street}, {SITE.address.city}. Pour toute visite ou
              remise de matériel, merci de nous écrire au préalable.
            </p>
            <div className="mt-7">
              <Button
                variant="outline"
                href={`https://www.openstreetmap.org/search?query=${encodeURIComponent("10 avenue Charles David 06670 Levens")}`}
              >
                Ouvrir la carte
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <iframe
              title="Carte de Levens (OpenStreetMap)"
              loading="lazy"
              className="h-[22rem] w-full border-0 grayscale-[0.3] sm:h-[26rem]"
              src="https://www.openstreetmap.org/export/embed.html?bbox=7.2800%2C43.8600%2C7.3150%2C43.8740&layer=mapnik&marker=43.8668%2C7.2967"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
