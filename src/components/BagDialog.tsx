import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Minus, Plus } from "lucide-react";
import { bagMessage, MAX_EACH, totalCents, type BagItem, type Delivery } from "@/domain/bag";
import { formatCents } from "@/domain/catalog/money";
import { productsQuery } from "@/features/catalog/queries";
import { connected } from "@/features/catalog/source";
import { useBag } from "@/features/bag/bag-context";
import { Dialog, DialogHeader } from "@/components/Dialog";
import { Button, ButtonLink } from "@/components/Button";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { SmartImage } from "@/components/SmartImage";
import { cn } from "@/lib/utils";

const DELIVERY: { id: Delivery; label: string }[] = [
  { id: "retirar", label: "Vou buscar na loja" },
  { id: "entrega", label: "Quero receber em casa" },
];

function Line({ item, gone, onRemove }: { item: BagItem; gone: boolean; onRemove: () => void }) {
  const { change } = useBag();
  const step =
    "grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-secondary disabled:opacity-35";

  return (
    <li className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 border-b border-border py-5">
      <SmartImage src={item.image ?? ""} alt="" focus={item.focus} className="aspect-3/4 w-20" />
      <div className="min-w-0">
        <p className="font-medium leading-snug">{item.name}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {item.size ? `Tamanho ${item.size}` : "A loja ajuda com o tamanho"}
          {item.color ? `, ${item.color.toLowerCase()}` : ""}
        </p>
        {gone ? (
          <p className="mt-1 text-sm font-semibold text-destructive">
            Acabou no estoque. A loja pode ver outra parecida.
          </p>
        ) : null}
        {item.priceCents !== undefined ? (
          <p className="mt-1 font-semibold">{formatCents(item.priceCents * item.quantity)}</p>
        ) : null}
        <div className="-ml-3 mt-1 flex items-center">
          <button
            type="button"
            className={step}
            disabled={item.quantity === 1}
            onClick={() => change(item, item.quantity - 1)}
            aria-label={`Uma a menos de ${item.name}`}
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="w-6 text-center tabular-nums" aria-label={`Quantidade ${item.quantity}`}>
            {item.quantity}
          </span>
          <button
            type="button"
            className={step}
            disabled={item.quantity === MAX_EACH}
            onClick={() => change(item, item.quantity + 1)}
            aria-label={`Mais uma de ${item.name}`}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="ml-auto min-h-11 px-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
            aria-label={`Tirar ${item.name} da sacola`}
          >
            Tirar
          </button>
        </div>
      </div>
    </li>
  );
}

export function BagDialog() {
  const { items, open, setOpen, change, replace } = useBag();
  const [delivery, setDelivery] = useState<Delivery>("retirar");
  const [name, setName] = useState("");
  const [removed, setRemoved] = useState<BagItem[] | null>(null);
  const [sent, setSent] = useState(false);
  // Com o estoque ligado, a sacola guardada de ontem avisa o que já foi vendido.
  const { data: stock } = useQuery({ ...productsQuery(), enabled: connected && open });
  const isGone = (item: BagItem) =>
    connected &&
    stock !== undefined &&
    !stock.some(
      (p) =>
        p.slug === item.slug &&
        p.variants.some(
          (v) =>
            v.active &&
            (!item.size || v.attributes.size === item.size) &&
            (!item.color || v.attributes.color === item.color),
        ),
    );
  const total = totalCents(items);
  const close = () => {
    setOpen(false);
    setRemoved(null);
    setSent(false);
  };

  return (
    <Dialog open={open} onClose={close} side="direita" title="Sua sacola">
      <div className="flex h-full flex-col">
        <DialogHeader title="Sua sacola" onClose={close} />

        {removed ? (
          <p className="chegar mx-6 flex items-center justify-between gap-3 bg-secondary px-4 py-2 text-sm">
            Peça tirada.
            <button
              type="button"
              className="min-h-11 font-semibold text-primary underline underline-offset-4"
              onClick={() => {
                replace(removed);
                setRemoved(null);
              }}
            >
              Desfazer
            </button>
          </p>
        ) : null}

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-5 px-6 pb-16">
            <p className="font-display text-3xl leading-tight">Ainda está vazia</p>
            <p className="text-muted-foreground">
              Toque no botão de mais em uma peça. Quando terminar, mande tudo de uma vez para a loja
              pelo WhatsApp.
            </p>
            <ButtonLink to="/feminino" onClick={close}>
              Ver as peças
            </ButtonLink>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6" aria-label="Peças na sacola">
              {items.map((item) => (
                <Line
                  key={`${item.slug}|${item.size}|${item.color}`}
                  item={item}
                  gone={isGone(item)}
                  onRemove={() => {
                    setRemoved(items);
                    change(item, 0);
                  }}
                />
              ))}
            </ul>

            <div className="space-y-4 border-t border-border bg-muted px-6 pb-6 pt-5">
              <fieldset>
                <legend className="sr-only">Como você quer receber</legend>
                <div className="grid grid-cols-2 gap-2">
                  {DELIVERY.map((option) => (
                    <label
                      key={option.id}
                      className={cn(
                        "flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-2 text-center text-sm leading-tight transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
                        delivery === option.id
                          ? "border-primary bg-card font-semibold text-primary"
                          : "border-border hover:border-input",
                      )}
                    >
                      <input
                        type="radio"
                        name="entrega"
                        className="sr-only"
                        checked={delivery === option.id}
                        onChange={() => setDelivery(option.id)}
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="block text-sm">
                Seu nome (se quiser)
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={60}
                  autoComplete="given-name"
                  className="mt-1.5 h-12 w-full rounded-xl border border-input bg-card px-4 text-base"
                />
              </label>

              {total !== undefined ? (
                <p className="flex items-baseline justify-between">
                  <span className="text-muted-foreground">Soma aproximada</span>
                  <strong className="text-xl">{formatCents(total)}</strong>
                </p>
              ) : null}

              <WhatsAppLink
                variant="whatsapp"
                size="lg"
                className="w-full"
                message={bagMessage(items, delivery, name)}
                context="sacola"
                onClick={() => setSent(true)}
              >
                Mandar para a loja no WhatsApp
              </WhatsAppLink>
              {sent ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    replace([]);
                    setSent(false);
                  }}
                >
                  Já mandei, esvaziar a sacola
                </Button>
              ) : (
                <p className="text-center text-sm text-muted-foreground">
                  Você não paga nada aqui. A loja confirma se tem a peça e o preço.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}
