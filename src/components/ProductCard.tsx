import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { SizeDialog } from "@/components/SizeDialog";
import { useBag } from "@/features/bag/bag-context";
import { toBagItem } from "@/features/bag/to-bag-item";
import { track } from "@/lib/analytics";
import { carryPhoto } from "@/lib/motion";
import type { ProductView } from "@/features/catalog/view-model";

/** "P ao GG" diz o mesmo que quatro etiquetas e cabe no celular. */
function sizeRange(sizes: string[]): string {
  const first = sizes[0];
  const last = sizes[sizes.length - 1];
  return sizes.length > 1 ? `Do ${first} ao ${last}` : `Tamanho ${first}`;
}

/**
 * Tocar em qualquer lugar abre a peça. O botão de mais põe na sacola daqui
 * mesmo, perguntando o tamanho quando a peça tem mais de um.
 */
export function ProductCard({ product }: { product: ProductView }) {
  const photo = useRef<HTMLDivElement>(null);
  const [choosing, setChoosing] = useState(false);
  const { add } = useBag();
  const asks = product.sizes.length > 0 || product.colors.length > 1;
  const image = () => photo.current?.querySelector("img") ?? null;

  return (
    <article className="group relative">
      <div className="relative" ref={photo}>
        <SmartImage
          src={product.image ?? ""}
          alt=""
          focus={product.imageFocus}
          className="aspect-3/4 w-full"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {product.isNew ? (
          <span className="absolute left-0 top-4 bg-card px-3 py-1 text-sm font-medium text-primary">
            Chegou agora
          </span>
        ) : null}
        <button
          type="button"
          onClick={() => (asks ? setChoosing(true) : add(toBagItem(product), image()))}
          aria-label={`Colocar na sacola: ${product.name}`}
          className="absolute bottom-3 right-3 z-10 grid h-12 w-12 place-items-center rounded-full bg-card text-primary shadow-[0_4px_16px_rgb(36_26_51/0.2)] transition-[transform,background-color,color] duration-200 hover:bg-primary hover:text-primary-foreground active:scale-90"
        >
          <Plus className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <h3 className="mt-3 text-base leading-snug">
        <Link
          to="/produto/$slug"
          params={{ slug: product.slug }}
          onClick={() => {
            carryPhoto(image()?.parentElement);
            track("product_click", { product: product.id });
          }}
          className="before:absolute before:inset-0 before:content-[''] group-hover:underline group-hover:underline-offset-4"
        >
          {product.name}
        </Link>
      </h3>
      <p className="mt-1 text-lg font-semibold leading-none">
        {product.originalPriceLabel ? (
          <s className="mr-2 text-base font-normal text-muted-foreground">
            {product.originalPriceLabel}
          </s>
        ) : null}
        {product.priceLabel ?? "Consulte o preço"}
      </p>
      {product.sizes.length > 0 ? (
        <p className="mt-1.5 text-sm text-muted-foreground">{sizeRange(product.sizes)}</p>
      ) : null}

      {asks ? (
        <SizeDialog
          product={product}
          open={choosing}
          onClose={() => setChoosing(false)}
          photo={image}
        />
      ) : null}
    </article>
  );
}
