import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { ProductZoom } from "@/components/ProductZoom";
import type { ProductImage } from "@/domain/catalog/types";
import { cn } from "@/lib/utils";

/**
 * Galeria da página de produto: miniaturas, lente de aumento no desktop
 * (hover) e visualizador em tela cheia com pinça/arraste no celular.
 */
export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null);

  const active = images[Math.min(index, images.length - 1)];
  if (!active) {
    return <SmartImage src="" alt={name} className="aspect-4/5 w-full" />;
  }

  const large = active.srcLarge ?? active.src;

  return (
    <div className="flex flex-col gap-4 md:flex-row-reverse md:items-start">
      <div
        className="group relative flex-1"
        onMouseMove={(e) => {
          if (!active.srcLarge) return;
          const rect = e.currentTarget.getBoundingClientRect();
          setLens({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
          });
        }}
        onMouseLeave={() => setLens(null)}
      >
        <div data-foto-da-peca style={{ viewTransitionName: "peca" }}>
          <SmartImage
            src={active.src}
            alt={active.alt}
            focus={active.focus}
            className="aspect-4/5 w-full"
            eager
          />
        </div>

        {lens ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block"
            style={{
              backgroundImage: `url(${large})`,
              backgroundSize: "220%",
              backgroundPosition: `${lens.x}% ${lens.y}%`,
              backgroundRepeat: "no-repeat",
            }}
          />
        ) : null}

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`Ampliar foto de ${name}`}
          className="absolute right-3 top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-card text-primary shadow-[0_4px_16px_rgb(36_26_51/0.2)] transition-transform active:scale-90"
        >
          <ZoomIn className="h-4 w-4" aria-hidden="true" />
        </button>

        {zoomOpen ? (
          <ProductZoom
            src={large}
            alt={active.alt}
            caption={name}
            onClose={() => setZoomOpen(false)}
          />
        ) : null}
        {active.color ? (
          <p className="mt-2 text-sm text-muted-foreground max-md:px-5">
            Cor nesta foto: {active.color}
          </p>
        ) : null}
      </div>

      {images.length > 1 ? (
        <ul className="flex gap-3 md:w-20 md:flex-col" aria-label="Outras fotos do produto">
          {images.map((image, i) => (
            <li key={image.id} className="w-16 shrink-0 md:w-full">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ver foto ${i + 1} de ${images.length}`}
                aria-current={i === index}
                className={cn(
                  "block w-full overflow-hidden border-2 transition-colors",
                  i === index ? "border-primary" : "border-transparent hover:border-primary/40",
                )}
              >
                <SmartImage src={image.src} alt={image.alt} className="aspect-4/5 w-full" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
