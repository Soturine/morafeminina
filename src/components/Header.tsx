import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag } from "lucide-react";
import type { Category } from "@/domain/catalog/types";
import { Dialog, DialogHeader } from "@/components/Dialog";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { useBag } from "@/features/bag/bag-context";
import { site } from "@/data/site";

const ICON =
  "relative grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-secondary";

/** Palavras que qualquer pessoa usaria, prontas para tocar. */
const IDEAS = ["Vestido", "Saia", "Blusa", "Jeans", "Festa", "Bebê", "Bolsa"];

export function Header({ departments = [] }: { departments?: Category[] }) {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [words, setWords] = useState("");
  const { count, setOpen } = useBag();
  const navigate = useNavigate();
  const badge = useRef<HTMLSpanElement>(null);

  // O número dá um pulo quando a peça chega na sacola.
  const before = useRef(0);
  useEffect(() => {
    if (count > before.current && before.current + count > 1) {
      badge.current?.classList.remove("pulo");
      void badge.current?.offsetWidth;
      badge.current?.classList.add("pulo");
    }
    before.current = count;
  }, [count]);

  const find = (text: string) => {
    if (!text.trim()) return;
    setSearch(false);
    setWords("");
    void navigate({ to: "/catalogo", search: { busca: text.trim() } });
  };

  const links = (
    <>
      {departments.map((d) => (
        <li key={d.id}>
          <Link
            to="/catalogo/$slug"
            params={{ slug: d.slug }}
            onClick={() => setMenu(false)}
            className="link-underline inline-flex min-h-11 items-center"
            activeProps={{ className: "text-primary font-semibold" }}
          >
            {d.name}
          </Link>
        </li>
      ))}
      <li>
        <Link
          to="/novidades"
          onClick={() => setMenu(false)}
          className="link-underline inline-flex min-h-11 items-center"
          activeProps={{ className: "text-primary font-semibold" }}
        >
          Novidades
        </Link>
      </li>
      <li>
        <Link
          to="/contato"
          onClick={() => setMenu(false)}
          className="link-underline inline-flex min-h-11 items-center"
          activeProps={{ className: "text-primary font-semibold" }}
        >
          A loja
        </Link>
      </li>
    </>
  );

  return (
    <header
      className="sticky top-0 z-50 border-b border-border bg-background"
      style={{ viewTransitionName: "topo" }}
    >
      <p className="hidden bg-fachada-escura px-4 py-2 text-center text-sm text-white sm:block">
        Escolha aqui, confirme pelo WhatsApp e busque na loja, em {site.address.city}.
      </p>
      <div className="shell flex h-16 items-center gap-2 lg:h-20 lg:gap-8">
        <button
          type="button"
          onClick={() => setMenu(true)}
          aria-label="Abrir menu"
          className={`${ICON} -ml-2.5 lg:hidden`}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <Link to="/" aria-label={`${site.shortName}, início`} className="shrink-0 text-primary">
          <Logo className="h-9 w-auto lg:h-11" />
        </Link>

        <nav aria-label="Navegação principal" className="hidden flex-1 lg:block">
          <ul className="flex items-center gap-7">{links}</ul>
        </nav>

        <div className="ml-auto flex items-center">
          <button
            type="button"
            onClick={() => setSearch(true)}
            aria-label="Buscar uma peça"
            className={ICON}
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            data-sacola
            onClick={() => setOpen(true)}
            aria-label={`Abrir a sacola, ${count} ${count === 1 ? "peça" : "peças"}`}
            className={`${ICON} -mr-2.5`}
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {count > 0 ? (
              <span
                ref={badge}
                className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-semibold tabular-nums text-white"
              >
                {count}
              </span>
            ) : null}
          </button>
        </div>
      </div>

      <Dialog open={menu} onClose={() => setMenu(false)} side="esquerda" title="Menu">
        <DialogHeader title="O que você procura?" onClose={() => setMenu(false)} />
        <nav aria-label="Menu" className="px-6 pb-8">
          <ul className="flex flex-col gap-1 py-4 font-display text-[1.75rem]">{links}</ul>
          <WhatsAppLink size="md" className="mt-4 w-full" context="menu">
            Falar com a loja
          </WhatsAppLink>
        </nav>
      </Dialog>

      <Dialog open={search} onClose={() => setSearch(false)} side="topo" title="Buscar uma peça">
        <div className="shell pb-10">
          <DialogHeader title="O que você procura?" onClose={() => setSearch(false)} />
          <form
            role="search"
            className="flex gap-3 px-6"
            onSubmit={(event) => {
              event.preventDefault();
              find(words);
            }}
          >
            <input
              type="search"
              value={words}
              onChange={(event) => setWords(event.target.value)}
              aria-label="Nome da peça"
              placeholder="Ex.: vestido florido"
              className="h-14 min-w-0 flex-1 rounded-full border border-input bg-background px-6 text-lg"
            />
            <Button type="submit" size="lg" className="max-sm:px-5">
              Buscar
            </Button>
          </form>
          <ul className="mt-5 flex flex-wrap gap-2 px-6" aria-label="Sugestões">
            {IDEAS.map((idea) => (
              <li key={idea}>
                <button
                  type="button"
                  onClick={() => find(idea)}
                  className="min-h-11 rounded-full bg-secondary px-5 transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {idea}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Dialog>
    </header>
  );
}
