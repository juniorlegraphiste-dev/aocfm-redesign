import { Cross, HandHeart, Users, Handshake, Sunrise, type LucideIcon } from "lucide-react";
import { VALUES } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Heading";

const icons: Record<string, LucideIcon> = {
  foi: Cross,
  solidarite: HandHeart,
  fraternite: Users,
  engagement: Handshake,
  esperance: Sunrise,
};

export function ValuesSection({ tone = "ivory" }: { tone?: "ivory" | "white" }) {
  return (
    <section className={tone === "white" ? "section bg-white" : "section bg-ivory"} aria-labelledby="valeurs-titre">
      <div className="container-x">
        <SectionHeading number="04" label="Nos valeurs" title={<span id="valeurs-titre">Cinq valeurs, une même boussole.</span>} align="center" />
        <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-5">
          {VALUES.map((v, i) => {
            const Icon = icons[v.key];
            return (
              <Reveal as="li" key={v.key} delay={i * 0.08} className="text-center">
                <span className="mx-auto flex size-16 items-center justify-center rounded-full border border-champagne/70 text-deep transition-all duration-500 hover:-translate-y-1 hover:border-champagne hover:bg-night hover:text-champagne">
                  <Icon aria-hidden className="size-7" strokeWidth={1.3} />
                </span>
                <p className="mono-label mt-6 text-champagne-dark">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display-sm mt-2 text-night">{v.title}</h3>
                <p className="mx-auto mt-3 max-w-[15rem] text-[0.95rem] leading-relaxed text-night/70">{v.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
