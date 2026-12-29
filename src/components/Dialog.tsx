import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const SIDES = {
  direita: "janela-direita",
  esquerda: "janela-esquerda",
  topo: "janela-topo",
  baixo: "janela-baixo",
} as const;

/**
 * Janela nativa do navegador: Esc fecha, o foco fica dentro dela e volta para
 * o botão que a abriu. Tocar fora também fecha.
 */
export function Dialog({
  open,
  onClose,
  side,
  title,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  side: keyof typeof SIDES;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={cn("janela", SIDES[side], className)}
    >
      {children}
    </dialog>
  );
}

export function DialogHeader({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 px-6 pb-2 pt-5">
      <h2 className="text-2xl">{title}</h2>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar"
        className="-mr-2.5 grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-secondary"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
