import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { addItem, countItems, readBag, setQuantity, type BagItem } from "@/domain/bag";
import { calmMotion } from "@/lib/motion";

const KEY = "mora-sacola";

type BagContextValue = {
  items: BagItem[];
  count: number;
  open: boolean;
  /** Último aviso para mostrar e para o leitor de tela. */
  notice: string;
  setOpen: (open: boolean) => void;
  /** `from` é a foto que voa até a sacola. */
  add: (item: BagItem, from?: Element | null) => void;
  change: (item: BagItem, quantity: number) => void;
  replace: (items: BagItem[]) => void;
};

const BagContext = createContext<BagContextValue | null>(null);

/** A foto da peça sai do lugar e entra na sacola: mostra para onde ela foi. */
function fly(from: Element) {
  const target = document.querySelector("[data-sacola]");
  if (!target || calmMotion()) return;
  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const copy = from.cloneNode(true) as HTMLElement;
  copy.setAttribute("aria-hidden", "true");
  Object.assign(copy.style, {
    position: "fixed",
    left: `${a.left}px`,
    top: `${a.top}px`,
    width: `${a.width}px`,
    height: `${a.height}px`,
    objectFit: "cover",
    margin: "0",
    zIndex: "90",
    pointerEvents: "none",
    viewTransitionName: "none",
  });
  document.body.append(copy);
  const x = b.left + b.width / 2 - (a.left + a.width / 2);
  const y = b.top + b.height / 2 - (a.top + a.height / 2);
  copy
    .animate(
      [
        { transform: "none", opacity: 1 },
        {
          transform: `translate(${x * 0.45}px, ${y * 0.7 - 40}px) scale(.45)`,
          opacity: 1,
          offset: 0.55,
        },
        { transform: `translate(${x}px, ${y}px) scale(.04)`, opacity: 0.6 },
      ],
      { duration: 620, easing: "cubic-bezier(.3,.1,.3,1)" },
    )
    .finished.finally(() => copy.remove());
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const loaded = useRef(false);

  useEffect(() => {
    const load = () => {
      try {
        setItems(readBag(localStorage.getItem(KEY)));
      } catch {
        /* navegador sem armazenamento: a sacola vale só nesta visita */
      }
    };
    load();
    loaded.current = true;
    // Outra aba aberta na mesma loja mostra a mesma sacola.
    const onStorage = (event: StorageEvent) => {
      if (event.key === KEY) load();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 6000);
    return () => clearTimeout(timer);
  }, [notice]);

  const save = useCallback((next: BagItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* idem */
    }
  }, []);

  const add = useCallback(
    (item: BagItem, from?: Element | null) => {
      if (from) fly(from);
      save(addItem(items, item));
      setNotice(`${item.name}${item.size ? `, tamanho ${item.size},` : ""} está na sacola.`);
    },
    [items, save],
  );

  const change = useCallback(
    (item: BagItem, quantity: number) => save(setQuantity(items, item, quantity)),
    [items, save],
  );

  const value = useMemo(
    () => ({ items, count: countItems(items), open, notice, setOpen, add, change, replace: save }),
    [items, open, notice, add, change, save],
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const value = useContext(BagContext);
  if (!value) throw new Error("useBag precisa estar dentro de BagProvider");
  return value;
}
