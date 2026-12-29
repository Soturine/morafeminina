import { useState } from "react";
import { Dialog, DialogHeader } from "@/components/Dialog";
import { Choices, HELP_ME } from "@/components/Choices";
import { Button } from "@/components/Button";
import { useBag } from "@/features/bag/bag-context";
import { toBagItem } from "@/features/bag/to-bag-item";
import { track } from "@/lib/analytics";
import type { ProductView } from "@/features/catalog/view-model";

/** Pergunta só o que falta para a peça entrar na sacola. */
export function SizeDialog({
  product,
  open,
  onClose,
  photo,
}: {
  product: ProductView;
  open: boolean;
  onClose: () => void;
  photo: () => Element | null;
}) {
  const { add } = useBag();
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [missing, setMissing] = useState(false);

  /** Tamanho e cor que não existem juntos não aparecem juntos. */
  const exists = (s: string, c: string) =>
    product.options.some(
      (o) => (!s || s === HELP_ME || o.size === s) && (!c || !o.color || o.color === c),
    );

  const confirm = () => {
    if (product.sizes.length > 0 && !size) {
      setMissing(true);
      return;
    }
    onClose();
    add(toBagItem(product, size === HELP_ME ? "" : size, color), photo());
    track("product_interest_click", { product: product.id });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      side="baixo"
      title={`Escolher tamanho de ${product.name}`}
    >
      <DialogHeader title={product.name} onClose={onClose} />
      <div className="space-y-6 px-6 pb-8 pt-2">
        {product.sizes.length > 0 ? (
          <Choices
            legend="Qual é o seu tamanho?"
            options={product.sizes.filter((s) => exists(s, color))}
            value={size}
            onChange={(value) => {
              setSize(value);
              setMissing(false);
            }}
            withHelp
            wrong={missing}
          />
        ) : null}
        {product.colors.length > 1 ? (
          <Choices
            legend="Cor"
            options={product.colors.filter((c) => exists(size, c))}
            value={color}
            onChange={setColor}
          />
        ) : null}
        <Button size="lg" className="w-full" onClick={confirm}>
          Colocar na sacola
        </Button>
      </div>
    </Dialog>
  );
}
