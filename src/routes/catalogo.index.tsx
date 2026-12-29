import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { departmentsQuery, productsQuery } from "@/features/catalog/queries";
import { Catalog } from "@/components/Catalog";
import { Section, SectionHeading } from "@/components/Section";

const title = "Todas as peças | Mora Moda Feminina e Infantil em Jacareí";
const description =
  "Moda feminina, infantil, bebê, enxoval e acessórios da Mora Moda, em Jacareí - SP. Escolha pelo site e confirme pelo WhatsApp.";

export const Route = createFileRoute("/catalogo/")({
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(departmentsQuery()),
      context.queryClient.ensureQueryData(productsQuery()),
    ]).then(() => undefined),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/catalogo" },
    ],
    links: [{ rel: "canonical", href: "/catalogo" }],
  }),
  component: CatalogoIndex,
});

function CatalogoIndex() {
  const { data: departments } = useSuspenseQuery(departmentsQuery());
  const { data: products } = useSuspenseQuery(productsQuery());
  const { busca } = Route.useSearch();

  return (
    <Section className="pt-10 md:pt-14">
      <SectionHeading as="h1" title={busca ? `Resultado para “${busca}”` : "Todas as peças"} />
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Departamentos">
        {departments.map((d) => (
          <li key={d.id}>
            <Link
              to="/catalogo/$slug"
              params={{ slug: d.slug }}
              className="inline-flex min-h-11 items-center rounded-full bg-secondary px-5 transition-colors hover:bg-primary hover:text-white"
            >
              {d.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Catalog products={products} />
      </div>
    </Section>
  );
}
