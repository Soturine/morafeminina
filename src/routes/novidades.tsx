import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { newProductsQuery } from "@/features/catalog/queries";
import { Catalog } from "@/components/Catalog";
import { InstagramSection } from "@/components/InstagramSection";
import { Section, SectionHeading } from "@/components/Section";

const title = "Novidades | Mora Moda Feminina e Infantil em Jacareí";
const description =
  "Acompanhe as novidades da Mora Moda, em Jacareí - SP: publicações recentes do Instagram @mora.feminina e fotos atuais da loja.";

export const Route = createFileRoute("/novidades")({
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(newProductsQuery());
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

function NovidadesPage() {
  const { data: arrivals } = useSuspenseQuery(newProductsQuery());

  return (
    <>
      <Section className="pt-10 md:pt-14">
        <SectionHeading as="h1" title="Novidades" description="O que acabou de entrar na arara." />
        <div className="mt-8">
          <Catalog products={arrivals} />
        </div>
      </Section>
      <InstagramSection />
    </>
  );
}
