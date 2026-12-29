import { useLayoutEffect, useRef, type RefObject } from "react";

/** A pessoa pediu menos movimento no aparelho dela. */
export const calmMotion = () =>
  typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Leva a foto tocada até a página da peça. O nome precisa ser único na tela,
 * então quem o tinha antes o perde.
 */
export function carryPhoto(photo: Element | null | undefined) {
  for (const old of document.querySelectorAll<HTMLElement>("[data-foto-da-peca]")) {
    old.style.viewTransitionName = "none";
  }
  if (photo instanceof HTMLElement) photo.style.viewTransitionName = "peca";
}

/**
 * Ao filtrar, as peças que ficam deslizam para o lugar novo em vez de pular.
 * `key` muda quando a lista muda.
 */
export function useSlideToPlace(list: RefObject<HTMLElement | null>, key: string) {
  const places = useRef(new Map<string, DOMRect>());

  useLayoutEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>("[data-slug]") ?? [];
    const next = new Map<string, DOMRect>();
    const calm = calmMotion();
    for (const item of items) {
      const slug = item.dataset["slug"] ?? "";
      const now = item.getBoundingClientRect();
      const before = places.current.get(slug);
      next.set(slug, now);
      if (calm || places.current.size === 0 || now.top > window.innerHeight) continue;
      item.animate(
        before
          ? [
              { transform: `translate(${before.left - now.left}px, ${before.top - now.top}px)` },
              { transform: "none" },
            ]
          : [
              { opacity: 0, transform: "scale(.94)" },
              { opacity: 1, transform: "none" },
            ],
        { duration: 360, easing: "cubic-bezier(.22,.8,.24,1)" },
      );
    }
    places.current = next;
  }, [list, key]);
}
