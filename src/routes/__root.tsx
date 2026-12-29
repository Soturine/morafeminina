import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, SectionHeading } from "@/components/Section";
import { Button, ButtonLink } from "@/components/Button";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { BagDialog } from "@/components/BagDialog";
import { Notice } from "@/components/Notice";
import { BagProvider } from "@/features/bag/bag-context";
import { readFilters } from "@/features/catalog/filters";
import { clothingStoreSchema } from "@/lib/structured-data";
import { departmentsQuery } from "@/features/catalog/queries";

function NotFoundComponent() {
  return (
    <Section>
      <SectionHeading
        as="h1"
        title="Esta página não existe mais"
        description="O endereço pode ter mudado ou a peça saiu do site. Veja o que tem agora ou pergunte para a loja."
      />
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to="/catalogo">Ver todas as peças</ButtonLink>
        <WhatsAppLink variant="outline" size="md" context="404">
          Perguntar no WhatsApp
        </WhatsAppLink>
      </div>
    </Section>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <Section>
      <SectionHeading
        as="h1"
        title="A página não abriu"
        description="Pode ser a internet. Tente de novo; sua sacola continua guardada."
      />
      <div className="mt-8 flex flex-wrap gap-3">
        <Button
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          Tentar de novo
        </Button>
        <WhatsAppLink variant="outline" size="md" context="erro">
          Perguntar no WhatsApp
        </WhatsAppLink>
      </div>
    </Section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  /**
   * Departamentos do menu resolvidos no loader: garante o mesmo HTML no SSR e
   * na hidratação (useQuery no Header causava hydration mismatch).
   */
  validateSearch: readFilters,
  loader: async ({ context }) => ({
    // Sem resposta do estoque, o endereço, o horário e o WhatsApp continuam no ar.
    departments: await context.queryClient.ensureQueryData(departmentsQuery()).catch(() => []),
  }),
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Mora Moda Feminina e Infantil | Moda em Jacareí" },
      {
        name: "description",
        content:
          "Moda feminina e infantil em Jacareí com variedade, qualidade e ótimos preços. Compre na loja, consulte retirada ou entrega e fale conosco pelo WhatsApp.",
      },
      { property: "og:site_name", content: "Mora Moda Feminina e Infantil" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#470f50" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      ...["tenor-sans", "figtree"].map((font) => ({
        rel: "preload",
        href: `/fontes/${font}.woff2`,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      })),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(clothingStoreSchema()),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { departments } = Route.useLoaderData();

  return (
    <QueryClientProvider client={queryClient}>
      <BagProvider>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground"
        >
          Ir para o conteúdo
        </a>
        <div className="flex min-h-screen flex-col">
          <Header departments={departments} />
          <main id="conteudo" className="flex-1">
            {/* As páginas entram aqui. Sem <Outlet /> nenhuma delas aparece. */}
            <Outlet />
          </main>
          <Footer />
        </div>
        <Notice />
        <BagDialog />
      </BagProvider>
    </QueryClientProvider>
  );
}
