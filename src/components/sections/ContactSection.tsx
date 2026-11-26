import { Mail, MapPin } from "lucide-react";
import { SITE } from "@/content/site";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
} from "@/components/ui/SocialIcons";

export function ContactSection() {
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
    <section className="section bg-white" aria-labelledby="contact-titre">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <SectionHeading
          number="08"
          label="Contact"
          className="lg:col-span-6"
          title={
            <span id="contact-titre">
              Une question, une envie d'agir ? Écrivez-nous.
            </span>
          }
        >
          <Reveal className="mt-8">
           {/*  <Button to="/contact" variant="primary">
              Ouvrir le formulaire de contact
            </Button> */}
            <Button to="/#" variant="primary">
              Ouvrir le formulaire de contact
            </Button>
          </Reveal>
        </SectionHeading>

        <Reveal className="lg:col-span-5 lg:col-start-8">
          <div className="space-y-7 border-l border-champagne pl-8">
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
                  {SITE.address.street}, {SITE.address.city}
                </span>
              </span>
            </p>
            <ul className="flex gap-3 pt-2">
              {/* {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (nouvelle fenêtre)`}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-night/20 text-night transition-all duration-300 hover:-translate-y-0.5 hover:border-night hover:bg-night hover:text-ivory"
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
                    className="inline-flex size-11 items-center justify-center rounded-full border border-night/20 text-night"
                  >
                    <Icon className="size-5" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
