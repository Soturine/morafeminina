import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { newProductsQuery } from "@/features/catalog/queries";
import { Catalog } from "@/components/Catalog";
import { Pieces } from "@/components/Pieces";
import { InstagramSection } from "@/components/InstagramSection";
import { Section, SectionHeading } from "@/components/Section";

const title = "Novidades | Mora Moda Feminina e Infantil em Jacareí";
const description =
  "Acompanhe as novidades da Mora Moda, em Jacareí - SP: publicações recentes do Instagram @mora.feminina e fotos atuais da loja.";

export const Route = createFileRoute("/novidades")({
  loader: async ({ context }) => {
    await context.queryClient.prefetchQuery(newProductsQuery());
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/novidades" },
    ],
    links: [{ rel: "canonical", href: "/novidades" }],
  }),
  component: NovidadesPage,
});

function Arrivals() {
  const { data } = useSuspenseQuery(newProductsQuery());
  return <Catalog products={data} />;
}

function NovidadesPage() {
  return (
    <>
      <Section className="pt-10 md:pt-14">
        <SectionHeading as="h1" title="Novidades" description="O que acabou de entrar na arara." />
        <div className="mt-8">
          <Pieces>
            <Arrivals />
          </Pieces>
        </div>
      </Section>
      <InstagramSection />
    </>
  );
}
