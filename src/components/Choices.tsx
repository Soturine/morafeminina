import { cn } from "@/lib/utils";

/** Marcador de "me ajude": a cliente não trava por não saber o próprio tamanho. */
export const HELP_ME = "?";

/** Opções como botões grandes, nunca escondidas em uma lista. */
export function Choices({
  legend,
  options,
  value,
  onChange,
  withHelp = false,
  wrong = false,
}: {
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  withHelp?: boolean;
  /** Tentou pôr na sacola sem escolher. */
  wrong?: boolean;
}) {
  const button = (option: string, label: string) => (
    <button
      key={option}
      type="button"
      aria-pressed={value === option}
      onClick={() => onChange(value === option ? "" : option)}
      className={cn(
        "min-h-12 min-w-14 rounded-full border px-5 text-base transition-[background-color,color,border-color,transform] duration-150 active:scale-95",
        value === option
          ? "border-primary bg-primary font-semibold text-primary-foreground"
          : "border-input bg-card hover:border-primary",
      )}
    >
      {label}
    </button>
  );

  return (
    <fieldset className={cn("min-w-0", wrong && "negar")}>
      <legend className="mb-3 text-base font-semibold">
        {legend}
        {wrong ? <span className="ml-2 font-normal text-destructive">Escolha um</span> : null}
      </legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => button(option, option))}
        {withHelp ? button(HELP_ME, "Não sei meu tamanho") : null}
      </div>
    </fieldset>
  );
}
