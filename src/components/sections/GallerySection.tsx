import { useState } from "react";
import { HOME_GALLERY } from "@/content/gallery";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { Lightbox } from "@/components/gallery/Lightbox";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function GallerySection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section bg-sand" aria-labelledby="galerie-titre">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            number="05"
            label="Galerie"
            title={
              <span id="galerie-titre">Madagascar, regards et lumières.</span>
            }
          />
          {/* <Reveal>
            <Button to="/galerie" variant="outline">
              Toute la galerie
            </Button>
          </Reveal> */}
          <Reveal>
            <Button variant="outline" disabled arrow={false}>
              Toute la galerie
            </Button>
          </Reveal>
        </div>
        <div className="mt-14">
          <MasonryGallery items={HOME_GALLERY} onOpen={setOpen} />
        </div>
      </div>
      <Lightbox
        items={HOME_GALLERY}
        index={open}
        onClose={() => setOpen(null)}
        onChange={setOpen}
      />
    </section>
  );
}
