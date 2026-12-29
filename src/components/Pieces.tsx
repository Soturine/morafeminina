import { Suspense, type ReactNode } from "react";
import { CatchBoundary } from "@tanstack/react-router";
import { EmptyState } from "@/components/EmptyState";

export function Unavailable({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <EmptyState
      as={as}
      title="As peças não carregaram agora"
      text="Atualize a página em instantes ou pergunte para a loja, que mostra tudo pelo WhatsApp."
    />
  );
}

/** O que depende do estoque espera e falha aqui dentro. O resto da página continua no lugar. */
export function Pieces({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <CatchBoundary
      getResetKey={() => "pecas"}
      errorComponent={() => (
        <div className={className}>
          <Unavailable />
        </div>
      )}
    >
      <Suspense
        fallback={
          <p
            role="status"
            className={`min-h-[60svh] py-10 text-muted-foreground ${className ?? ""}`}
          >
            Buscando as peças…
          </p>
        }
      >
        {children}
      </Suspense>
    </CatchBoundary>
  );
}
