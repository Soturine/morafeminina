import { useMemo, useRef, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { SlidersHorizontal, X } from "lucide-react";
import type { Product } from "@/domain/catalog/types";
import { PRICE_DISCLAIMER, toProductViews } from "@/features/catalog/view-model";
import {
  applyFilters,
  FILTER_KEYS,
  ORDERS,
  PRICES,
  sortSizes,
  type Filters,
} from "@/features/catalog/filters";
import { useSlideToPlace } from "@/lib/motion";
import { ProductCard } from "@/components/ProductCard";
import { EmptyState } from "@/components/EmptyState";
import { Dialog, DialogHeader } from "@/components/Dialog";
import { Button } from "@/components/Button";
import { Choices } from "@/components/Choices";
import { cn } from "@/lib/utils";

const names = (list: (string | undefined)[]) =>
  [...new Set(list.filter((x): x is string => Boolean(x)))].sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );

export function Catalog({ products }: { products: Product[] }) {
  const items = useMemo(() => toProductViews(products), [products]);
  const filters: Filters = useSearch({ strict: false });
  const navigate = useNavigate();
  const grid = useRef<HTMLUListElement>(null);
  const [panel, setPanel] = useState(false);

  const change = (patch: Record<string, string>) => {
    const next = Object.fromEntries(
      Object.entries({ ...filters, ...patch }).filter(([, value]) => value),
    ) as Filters;
    void navigate({
      to: ".",
      search: next,
      replace: true,
      resetScroll: false,
      viewTransition: false,
    });
  };

  const types = useMemo(() => names(items.map((p) => p.categoryName)), [items]);
  const colors = useMemo(() => names(items.flatMap((p) => p.colors)), [items]);
  const sizes = useMemo(() => sortSizes(items.flatMap((p) => p.sizes)), [items]);
  const prices = PRICES.filter((range) =>
    items.some(
      (p) => p.priceValue !== undefined && p.priceValue >= range.min && p.priceValue < range.max,
    ),
  );

  const shown = useMemo(() => applyFilters(items, filters), [items, filters]);
  useSlideToPlace(grid, shown.map((p) => p.slug).join());

  const applied: { key: string; label: string }[] = [
    ...(filters.busca ? [{ key: "busca", label: `“${filters.busca}”` }] : []),
    ...FILTER_KEYS.flatMap((key): { key: string; label: string }[] => {
      const value = filters[key];
      if (!value) return [];
      if (key === "tamanho") return [{ key, label: `Tamanho ${value}` }];
      if (key === "preco")
        return [{ key, label: PRICES.find((p) => p.id === value)?.label ?? value }];
      return [{ key, label: value }];
    }),
  ];
  const clear = () => change({ busca: "", tipo: "", tamanho: "", cor: "", preco: "" });

  if (items.length === 0) return <EmptyState />;

  const tab = (value: string, label: string) => {
    const active = (filters.tipo ?? "") === value;
    return (
      <li key={value}>
        <button
          type="button"
          aria-pressed={active}
          onClick={() => change({ tipo: value })}
          className={cn(
            "min-h-12 whitespace-nowrap border-b-2 px-1 text-lg transition-colors",
            active
              ? "border-primary font-semibold text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          {label}
        </button>
      </li>
    );
  };

  return (
    <div>
      {types.length > 1 ? (
        <ul
          className="rolar -mx-5 flex gap-6 border-b border-border px-5 md:mx-0 md:px-0"
          aria-label="Tipo de peça"
        >
          {tab("", "Tudo")}
          {types.map((type) => tab(type, type))}
        </ul>
      ) : null}

      <div className="flex items-center gap-4 py-4">
        {sizes.length > 0 ? (
          <div className="rolar -ml-5 flex min-w-0 flex-1 items-center gap-2 pl-5 md:ml-0 md:pl-0">
            <span className="shrink-0 pr-1 font-medium" id="rotulo-tamanho">
              Seu tamanho
            </span>
            <ul className="flex gap-2" aria-labelledby="rotulo-tamanho">
              {sizes.map((size) => (
                <li key={size}>
                  <button
                    type="button"
                    aria-pressed={filters.tamanho === size}
                    onClick={() => change({ tamanho: filters.tamanho === size ? "" : size })}
                    className={cn(
                      "h-11 min-w-11 rounded-full border px-3 transition-[background-color,color,border-color,transform] active:scale-90",
                      filters.tamanho === size
                        ? "border-primary bg-primary font-semibold text-white"
                        : "border-border bg-card hover:border-primary",
                    )}
                  >
                    {size}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <span className="flex-1" />
        )}
        <Button variant="outline" size="sm" className="shrink-0" onClick={() => setPanel(true)}>
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span className="max-sm:sr-only">Cor, preço e ordem</span>
        </Button>
      </div>

      <div className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2">
        <p role="status" className="text-muted-foreground">
          {shown.length === 1 ? "1 peça" : `${shown.length} peças`}
        </p>
        {applied.map((filter) => (
          <button
            key={filter.key}
            type="button"
            onClick={() => change({ [filter.key]: "" })}
            aria-label={`Tirar o filtro ${filter.label}`}
            className="chegar flex min-h-11 items-center gap-2 rounded-full bg-secondary pl-4 pr-3 text-[0.9375rem] transition-colors hover:bg-border"
          >
            {filter.label}
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ))}
        {applied.length > 1 ? (
          <button
            type="button"
            onClick={clear}
            className="min-h-11 px-1 font-medium text-primary underline underline-offset-4"
          >
            Limpar tudo
          </button>
        ) : null}
      </div>

      {shown.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="Não achamos essa peça no site"
            text="A loja tem muito mais do que aparece aqui. Pergunte pelo WhatsApp, ou tire um filtro para ver outras peças."
            message={`Olá! Procurei ${filters.busca ? `“${filters.busca}”` : "uma peça"}${filters.tamanho ? `, tamanho ${filters.tamanho},` : ""} no site da Mora Moda e não achei. Vocês têm na loja?`}
          />
        </div>
      ) : (
        <>
          <h2 className="sr-only">Peças</h2>
          <ul
            ref={grid}
            className="mt-4 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4"
          >
            {shown.map((p) => (
              <li key={p.id} data-slug={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-12 max-w-2xl text-sm text-muted-foreground">{PRICE_DISCLAIMER}</p>

      <Dialog open={panel} onClose={() => setPanel(false)} side="direita" title="Filtrar e ordenar">
        <div className="flex h-full flex-col">
          <DialogHeader title="Filtrar e ordenar" onClose={() => setPanel(false)} />
          <div className="flex-1 space-y-8 overflow-y-auto px-6 py-4">
            <Choices
              legend="Mostrar primeiro"
              options={ORDERS.map((o) => o.label)}
              value={ORDERS.find((o) => o.id === (filters.ordem ?? ""))?.label ?? ORDERS[0].label}
              onChange={(label) =>
                change({ ordem: ORDERS.find((o) => o.label === label)?.id ?? "" })
              }
            />
            {prices.length > 1 ? (
              <Choices
                legend="Preço"
                options={prices.map((p) => p.label)}
                value={prices.find((p) => p.id === filters.preco)?.label ?? ""}
                onChange={(label) =>
                  change({ preco: prices.find((p) => p.label === label)?.id ?? "" })
                }
              />
            ) : null}
            {colors.length > 1 ? (
              <Choices
                legend="Cor"
                options={colors}
                value={filters.cor ?? ""}
                onChange={(cor) => change({ cor })}
              />
            ) : null}
          </div>
          <div className="border-t border-border p-6">
            <Button size="lg" className="w-full" onClick={() => setPanel(false)}>
              {shown.length === 1 ? "Ver 1 peça" : `Ver ${shown.length} peças`}
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
