import { dehydrate, hydrate, QueryClient, type DehydratedState } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { Unavailable } from "@/components/Pieces";
import { routeTree } from "./routeTree.gen";

function PageError() {
  return (
    <div className="shell pt-10">
      <Unavailable as="h1" />
    </div>
  );
}

export const getRouter = () => {
  // Uma segunda tentativa basta: a cliente não espera meio minuto para saber que não abriu.
  // No servidor nem isso: a página sai logo e o navegador tenta de novo.
  const retry = typeof window === "undefined" ? 0 : 1;
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry } } });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultViewTransition: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: PageError,
    // As peças que o servidor já leu vão junto com a página: sem isto, o navegador
    // busca tudo de novo e a tela fica em branco enquanto espera.
    dehydrate: () => ({ pecas: JSON.stringify(dehydrate(queryClient)) }),
    hydrate: ({ pecas }: { pecas: string }) =>
      hydrate(queryClient, JSON.parse(pecas) as DehydratedState),
  });

  return router;
};
