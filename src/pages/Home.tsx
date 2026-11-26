import { useSeo } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { CommitmentsShowcase } from "@/components/sections/CommitmentsShowcase";
import { ActionsMadagascar } from "@/components/sections/ActionsMadagascar";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { SolidarityCta } from "@/components/sections/SolidarityCta";
import { NewsSection } from "@/components/sections/NewsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { IMG } from "@/content/images";

export default function Home() {
  useSeo(
    "",
    "L'AOCFM mobilise des fonds et des ressources pour des actions humanitaires (foi, santé, éducation) au profit du district missionnaire d'Antsakabary, diocèse d'Ambanja, à Madagascar.",
  );
  return (
    <>
      <Hero />
      <AboutIntro />
      <CommitmentsShowcase />
      <ActionsMadagascar />
      <ValuesSection />
      <GallerySection />
      <SolidarityCta image={IMG.pupilsColor} />
      <NewsSection />
      <ContactSection />
    </>
  );
}
