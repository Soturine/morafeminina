import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Imagem com lugar reservado (a página não pula) e um aviso discreto quando a
 * foto some da origem. Aparece mesmo sem JavaScript.
 */
export function SmartImage({
  src,
  alt,
  width,
  height,
  className,
  imgClassName,
  focus,
  eager = false,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  /** Parte da foto que não pode ser cortada. */
  focus?: string | undefined;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // Foto que falhou antes de o site acordar não avisa de novo: confere o estado real.
  useEffect(() => {
    const img = ref.current;
    setFailed(!src || Boolean(img?.complete && img.naturalWidth === 0));
  }, [src]);

  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)}>
      {failed ? (
        <div className="grid h-full w-full place-items-center p-4 text-center text-sm text-muted-foreground">
          Peça a foto pelo WhatsApp
        </div>
      ) : (
        <img
          ref={ref}
          src={src}
          alt={alt}
          {...(width ? { width } : {})}
          {...(height ? { height } : {})}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          {...(eager ? { fetchPriority: "high" as const } : {})}
          {...(focus ? { style: { objectPosition: focus } } : {})}
          onError={() => setFailed(true)}
          className={cn("h-full w-full object-cover", imgClassName)}
        />
      )}
    </div>
  );
}
