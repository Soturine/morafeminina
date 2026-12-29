import { useState } from "react";
import { storePhotoList } from "@/data/store-photos";
import { SmartImage } from "@/components/SmartImage";
import { Lightbox } from "@/components/Lightbox";
import { Section, SectionHeading } from "@/components/Section";

/** Fotos da própria loja, guardadas com o site. Tocar amplia. */
export function PhotoGallery({
  title,
  description,
  headingAs = "h1",
  initialCount = storePhotoList.length,
}: {
  title: string;
  description?: string;
  headingAs?: "h1" | "h2";
  initialCount?: number;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const shown = storePhotoList.slice(0, initialCount);

  return (
    <Section id="galeria">
      <SectionHeading as={headingAs} title={title} {...(description ? { description } : {})} />
      <ul className="mt-10 columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
        {shown.map((photo, i) => (
          <li key={photo.id} className="mb-3 break-inside-avoid md:mb-5">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full"
              aria-label={`Ampliar: ${photo.alt}`}
            >
              <SmartImage
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>
      {index !== null ? (
        <Lightbox
          items={shown.map((photo) => ({ src: photo.src, alt: photo.alt }))}
          index={index}
          onClose={() => setIndex(null)}
          onIndexChange={setIndex}
        />
      ) : null}
    </Section>
  );
}
