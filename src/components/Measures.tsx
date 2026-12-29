import { useState } from "react";
import { Dialog, DialogHeader } from "@/components/Dialog";
import { WhatsAppLink } from "@/components/WhatsAppLink";

const MEASURES = [
  { id: "busto", label: "Busto", help: "Passe a fita na parte mais cheia, sem apertar." },
  { id: "cintura", label: "Cintura", help: "Na parte mais fina, um pouco acima do umbigo." },
  { id: "quadril", label: "Quadril", help: "Na parte mais larga, com os pés juntos." },
] as const;

/**
 * Tabela de medidas inventada faria a cliente comprar errado: cada marca veste
 * de um jeito. Aqui ela aprende a medir e a loja, que tem a peça na mão, responde.
 */
export function Measures({ product }: { product: string }) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const filled = MEASURES.filter((m) => values[m.id]);
  const message =
    filled.length > 0
      ? `Olá! Gostei da peça ${product}. Minhas medidas: ${filled
          .map((m) => `${m.label.toLowerCase()} ${values[m.id]} cm`)
          .join(", ")}. Qual tamanho serve em mim?`
      : `Olá! Gostei da peça ${product} e não sei o meu tamanho. Vocês me ajudam?`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-2 min-h-11 font-medium text-primary underline underline-offset-4"
      >
        Como tirar minhas medidas
      </button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        side="direita"
        title="Descubra seu tamanho"
      >
        <DialogHeader title="Descubra seu tamanho" onClose={() => setOpen(false)} />
        <div className="space-y-6 px-6 pb-8 pt-2">
          <p className="text-muted-foreground">
            Use uma fita métrica por cima de uma roupa fina. Preencha o que souber: a loja mede a
            peça e responde.
          </p>
          <div className="flex gap-6">
            <svg
              viewBox="0 0 120 230"
              aria-hidden="true"
              className="h-64 shrink-0 fill-none stroke-foreground [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]"
            >
              <path d="M52 34v12c0 5-24 6-27 14-4 10-3 26-2 40M68 34v12c0 5 24 6 27 14 4 10 3 26 2 40M36 66c2 14 8 26 8 38 0 14-13 24-13 44 0 22 8 44 10 76M84 66c-2 14-8 26-8 38 0 14 13 24 13 44 0 22-8 44-10 76M60 158v66" />
              <ellipse cx="60" cy="20" rx="11" ry="14" />
              <path
                className="stroke-primary [stroke-width:4]"
                d="M37 76c12 7 34 7 46 0M44 104c9 5 23 5 32 0M31 146c15 8 43 8 58 0"
              />
            </svg>
            <ul className="space-y-4">
              {MEASURES.map((measure) => (
                <li key={measure.id}>
                  <label className="block font-semibold" htmlFor={`medida-${measure.id}`}>
                    {measure.label}
                  </label>
                  <p
                    className="text-sm leading-snug text-muted-foreground"
                    id={`ajuda-${measure.id}`}
                  >
                    {measure.help}
                  </p>
                  <span className="mt-1.5 flex items-center gap-2">
                    <input
                      id={`medida-${measure.id}`}
                      aria-describedby={`ajuda-${measure.id}`}
                      inputMode="numeric"
                      maxLength={3}
                      value={values[measure.id] ?? ""}
                      onChange={(event) =>
                        setValues({
                          ...values,
                          [measure.id]: event.target.value.replace(/\D/g, ""),
                        })
                      }
                      className="h-11 w-20 rounded-xl border border-input px-3 text-center text-lg tabular-nums"
                    />
                    cm
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <WhatsAppLink size="lg" className="w-full" message={message} context="medidas">
            Perguntar meu tamanho
          </WhatsAppLink>
        </div>
      </Dialog>
    </>
  );
}
