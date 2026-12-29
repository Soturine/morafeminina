import { useBag } from "@/features/bag/bag-context";

/** Confirma que a peça entrou na sacola e oferece o próximo passo. */
export function Notice() {
  const { notice, setOpen } = useBag();
  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-5 z-40 flex justify-center"
    >
      {notice ? (
        <p
          key={notice}
          className="chegar pointer-events-auto flex max-w-md items-center gap-4 rounded-2xl bg-foreground py-2 pl-5 pr-3 text-white shadow-xl"
        >
          <span className="text-[0.9375rem] leading-snug">{notice}</span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="min-h-11 shrink-0 rounded-full px-3 font-semibold underline underline-offset-4 hover:bg-white/10"
          >
            Ver sacola
          </button>
        </p>
      ) : null}
    </div>
  );
}
