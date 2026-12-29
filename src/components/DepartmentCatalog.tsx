/**
 * Vitrine de um departamento da taxonomia.
 *
 * Uma única implementação atende `/catalogo/$slug`, `/feminino` e `/infantil`.
 * Nenhum `if (department === ...)`: tudo vem da taxonomia + CatalogRepository.
 */
import { useEffect } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { productsQuery } from "@/features/catalog/queries";
import { departmentBySlug } from "@/infrastructure/catalog/taxonomy";
import { Catalog } from "@/components/Catalog";
import { Section, SectionHeading } from "@/components/Section";
import { track } from "@/lib/analytics";

export function departmentFilters(slug: string) {
  return { departmentSlug: slug } as const;
}

export function DepartmentCatalog({ slug }: { slug: string }) {
  const department = departmentBySlug(slug);
  const { data: products } = useSuspenseQuery(productsQuery(departmentFilters(slug)));

  useEffect(() => {
    track("catalog_view", { segment: slug });
  }, [slug]);

  const title = department?.name ?? "Catálogo";

  return (
    <Section className="pt-10 md:pt-14">
      <SectionHeading
        as="h1"
        title={title}
        {...(department?.description ? { description: department.description } : {})}
      />
      <div className="mt-8">
        <Catalog products={products} />
      </div>
    </Section>
  );
}
