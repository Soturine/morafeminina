import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { calmMotion, carryPhoto } from "@/lib/motion";
import type { ProductView } from "@/features/catalog/view-model";

/**
 * A arara da loja: as peças penduradas passam de lado e balançam nos cabides
 * conforme a velocidade do dedo, como quando se empurra a roupa na arara.
 */
export function Rack({ products }: { products: ProductView[] }) {
  const rail = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = rail.current;
    if (!list || calmMotion()) return;
    let last = list.scrollLeft;
    let angle = 0;
    let speed = 0;
    let frame = 0;

    // Pêndulo com atrito: a rolagem empurra, a gravidade traz de volta.
    const swing = () => {
      const moved = list.scrollLeft - last;
      last = list.scrollLeft;
      speed = (speed + moved * 0.045 - angle * 0.07) * 0.9;
      angle = Math.max(-9, Math.min(9, angle + speed));
      list.style.setProperty("--balanco", `${angle.toFixed(2)}deg`);
      if (Math.abs(angle) + Math.abs(speed) > 0.03 || moved !== 0) {
        frame = requestAnimationFrame(swing);
      } else {
        frame = 0;
        list.style.setProperty("--balanco", "0deg");
      }
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(swing);
    };

    // No computador, a arara também anda arrastando com o mouse.
    let from: { x: number; left: number } | null = null;
    const down = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button === 0) {
        from = { x: event.clientX, left: list.scrollLeft };
      }
    };
    const move = (event: PointerEvent) => {
      if (!from) return;
      const distance = event.clientX - from.x;
      if (Math.abs(distance) > 6) list.dataset["arrastando"] = "";
      if ("arrastando" in list.dataset) list.scrollLeft = from.left - distance;
    };
    const up = () => {
      from = null;
      // Depois do clique que viria deste arrasto, para ele não abrir a peça.
      setTimeout(() => delete list.dataset["arrastando"]);
    };

    list.addEventListener("scroll", start, { passive: true });
    list.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("scroll", start);
      list.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  const push = (direction: 1 | -1) =>
    rail.current?.scrollBy({
      left: direction * rail.current.clientWidth * 0.7,
      behavior: calmMotion() ? "auto" : "smooth",
    });

  const arrow =
    "grid h-12 w-12 place-items-center rounded-full border border-input transition-[background-color,color,transform] hover:bg-primary hover:text-white active:scale-90";

  return (
    <div>
      <div className="shell mb-8 flex items-end justify-between gap-6">
        <h2 className="text-balance text-3xl leading-[1.1] md:text-[2.75rem]">
          Acabou de chegar na arara
        </h2>
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            className={arrow}
            onClick={() => push(-1)}
            aria-label="Peças anteriores"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className={arrow}
            onClick={() => push(1)}
            aria-label="Próximas peças"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative">
        <div aria-hidden="true" className="absolute inset-x-0 top-[1.1rem] h-1 bg-foreground" />
        <ul
          ref={rail}
          className="arara rolar flex cursor-grab snap-x scroll-px-5 gap-4 px-5 pb-8 md:gap-6 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))] md:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          {products.map((product, i) => (
            <li
              key={product.id}
              className="w-[62vw] max-w-72 shrink-0 snap-start sm:w-64"
              style={{ "--peso": 0.75 + ((i * 7) % 5) * 0.12 } as React.CSSProperties}
            >
              <Link
                to="/produto/$slug"
                params={{ slug: product.slug }}
                draggable={false}
                onClick={(event) =>
                  carryPhoto(event.currentTarget.querySelector("img")?.parentElement)
                }
                className="group block"
              >
                <svg
                  viewBox="0 0 200 74"
                  aria-hidden="true"
                  className="mx-auto block w-3/4 fill-none stroke-foreground [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3.5]"
                >
                  <path d="M100 40V31c0-5 11-6 11-15a11 11 0 0 0-22 0M100 40 14 71h172z" />
                </svg>
                <div className="pointer-events-none">
                  <SmartImage
                    src={product.image ?? ""}
                    alt=""
                    focus={product.imageFocus}
                    className="-mt-px aspect-3/4 w-full"
                  />
                </div>
                <span className="mt-3 block leading-snug group-hover:underline group-hover:underline-offset-4">
                  {product.name}
                </span>
                <span className="mt-0.5 block font-semibold">
                  {product.priceLabel ?? "Consulte o preço"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
