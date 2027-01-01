import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";
import { productQuery, productsQuery } from "@/features/catalog/queries";
import { PRICE_DISCLAIMER, toProductView, toProductViews } from "@/features/catalog/view-model";
import {
  getVariantAxes,
  imagesForColor,
  imagesForVariant,
  resolveVariant,
  sanitizeSelection,
  type VariantSelection,
} from "@/domain/catalog/variant-resolution";
import { useBag } from "@/features/bag/bag-context";
import { priceOf, toBagItem } from "@/features/bag/to-bag-item";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductCard } from "@/components/ProductCard";
import { Choices, HELP_ME } from "@/components/Choices";
import { Measures } from "@/components/Measures";
import { SizeTable } from "@/components/SizeTable";
import { Section, SectionHeading } from "@/components/Section";
import { Button, ButtonLink } from "@/components/Button";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { formatCents } from "@/domain/catalog/money";
import { productMessage } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Peças do mesmo departamento, para "Combina com o que você viu". */
const nearbyQuery = (departmentId?: string) =>
  productsQuery(departmentId ? { departmentSlug: departmentId.replace("dep-", "") } : {});

export const Route = createFileRoute("/produto/$slug")({
  loader: async ({ params, context }) => {
    const [product] = await Promise.all([
      context.queryClient.ensureQueryData(productQuery(params.slug)),
      context.queryClient.ensureQueryData(productsQuery()),
    ]);
    if (!product) throw notFound();
    await context.queryClient.ensureQueryData(nearbyQuery(product.departmentId));
    return { name: product.name, departmentId: product.departmentId };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Peça indisponível | Mora Moda" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.name} | Mora Moda Feminina e Infantil`;
    const description = `${loaderData.name} na Mora Moda, em Jacareí - SP. Confirme tamanhos, cores e disponibilidade pelo WhatsApp.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
      ],
    };
  },
  component: ProductPage,
  errorComponent: ProductError,
  notFoundComponent: ProductNotFound,
});

function ProductNotFound() {
  return (
    <Section>
      <SectionHeading
        as="h1"
        title="Esta peça saiu do site"
        description="Pode ter sido vendida ou o endereço mudou. Veja outras ou pergunte para a loja."
      />
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to="/catalogo">Ver todas as peças</ButtonLink>
        <WhatsAppLink variant="outline" size="md" context="peca_404">
          Perguntar no WhatsApp
        </WhatsAppLink>
      </div>
    </Section>
  );
}

function ProductError() {
  return (
    <Section>
      <SectionHeading
        as="h1"
        title="A peça não abriu"
        description="Pode ser a internet. Atualize a página ou fale com a loja pelo WhatsApp."
      />
    </Section>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  // Outra peça começa do zero, sem herdar o tamanho escolhido na anterior.
  return <ProductDetails key={slug} slug={slug} />;
}

function ProductDetails({ slug }: { slug: string }) {
  const { data: product } = useSuspenseQuery(productQuery(slug));
  const { add } = useBag();
  const [selection, setSelection] = useState<VariantSelection>({});
  const [helpWithSize, setHelpWithSize] = useState(false);
  const [missing, setMissing] = useState(0);
  const [buttonGone, setButtonGone] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const sizes = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // No celular o botão acompanha a rolagem depois que o principal sai da tela.
  useEffect(() => {
    if (!button.current) return;
    const watch = new IntersectionObserver(([entry]) => {
      setButtonGone(Boolean(entry && !entry.isIntersecting && entry.boundingClientRect.top < 0));
    });
    watch.observe(button.current);
    return () => watch.disconnect();
  }, []);

  if (!product) return <ProductNotFound />;

  const view = toProductView(product);
  const axes = getVariantAxes(product, selection);
  const images = imagesForColor(
    imagesForVariant(product, resolveVariant(product, selection)),
    selection["color"],
  );
  const hasSizes = view.sizes.length > 0;
  const chosenPrice = priceOf(view, selection["size"], selection["color"]);

  const choose = (key: string, value: string) => {
    if (key === "size") {
      setMissing(0);
      setHelpWithSize(value === HELP_ME);
    }
    setSelection((prev) =>
      sanitizeSelection(product, { ...prev, [key]: value === HELP_ME ? undefined : value }, key),
    );
  };

  const putInBag = () => {
    if (hasSizes && !selection["size"] && !helpWithSize) {
      setMissing((n) => n + 1);
      sizes.current?.scrollIntoView({ block: "center" });
      return;
    }
    add(
      toBagItem(view, selection["size"] ?? "", selection["color"] ?? ""),
      gallery.current?.querySelector("img"),
    );
    track("product_interest_click", { product: product.id });
  };

  return (
    <>
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-8 pb-16 pt-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:pt-10">
        <div ref={gallery} className="max-lg:-mx-5 md:max-lg:mx-0">
          {/* Outra cor abre na primeira foto dela. */}
          <ProductGallery key={images[0]?.id} images={images} name={product.name} />
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <nav aria-label="Você está em">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <li>
                <Link
                  to={product.departmentId ? "/catalogo/$slug" : "/catalogo"}
                  params={{ slug: product.departmentId?.replace("dep-", "") ?? "" }}
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {view.departmentName ?? "Todas as peças"}
                </Link>
              </li>
              {view.categoryName ? (
                <>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <li>{view.categoryName}</li>
                </>
              ) : null}
            </ol>
          </nav>

          <h1 className="text-balance text-4xl leading-[1.08] md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-2xl font-semibold">
            {view.originalPriceLabel ? (
              <s className="mr-3 text-lg font-normal text-muted-foreground">
                {view.originalPriceLabel}
              </s>
            ) : null}
            {chosenPrice !== undefined
              ? formatCents(chosenPrice)
              : (view.priceLabel ?? "Consulte o preço")}
          </p>
          {product.ageRange?.label ? (
            <p className="mt-2 text-muted-foreground">De {product.ageRange.label}</p>
          ) : null}

          <div className="mt-8 space-y-7">
            {axes.map((axis) =>
              axis.key === "color" && axis.options.length === 1 ? (
                <p key={axis.key}>
                  <span className="font-semibold">Cor</span>{" "}
                  <span className="text-muted-foreground">{axis.options[0]?.value}</span>
                </p>
              ) : (
                <div key={axis.key} ref={axis.key === "size" ? sizes : undefined}>
                  <Choices
                    // Trocar a chave faz o aviso balançar a cada nova tentativa.
                    key={axis.key === "size" ? missing : 0}
                    legend={axis.key === "size" ? "Qual é o seu tamanho?" : axis.label}
                    options={axis.options.filter((o) => o.available).map((o) => o.value)}
                    value={
                      axis.key === "size" && helpWithSize ? HELP_ME : (selection[axis.key] ?? "")
                    }
                    onChange={(value) => choose(axis.key, value)}
                    withHelp={axis.key === "size"}
                    wrong={axis.key === "size" && missing > 0}
                  />
                  {axis.key === "size" ? <Measures product={product.name} /> : null}
                </div>
              ),
            )}
          </div>

          <div className="mt-8 grid gap-3">
            <Button ref={button} size="lg" onClick={putInBag}>
              Colocar na sacola
            </Button>
            <WhatsAppLink
              variant="outline"
              size="md"
              message={productMessage(product.name)}
              context={product.id}
            >
              Perguntar sobre esta peça
            </WhatsAppLink>
          </div>

          {product.description ? (
            <p className="mt-8 text-pretty leading-relaxed">{product.description}</p>
          ) : null}
          {product.composition ? (
            <p className="mt-4">
              <span className="font-semibold">Composição</span>{" "}
              <span className="text-muted-foreground">{product.composition}</span>
            </p>
          ) : null}
          {product.sizeTable ? <SizeTable table={product.sizeTable} /> : null}
          <p className="mt-8 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
            {PRICE_DISCLAIMER}
          </p>
        </div>
      </div>

      <Related
        slug={product.slug}
        {...(product.departmentId ? { departmentId: product.departmentId } : {})}
      />

      <div
        inert={!buttonGone}
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-border bg-card px-5 py-3 transition-transform duration-300 lg:hidden",
          !buttonGone && "translate-y-full",
        )}
      >
        <p className="min-w-0 flex-1 truncate font-medium">{product.name}</p>
        <Button size="sm" onClick={putInBag}>
          Pôr na sacola
        </Button>
      </div>
    </>
  );
}

function Related({ slug, departmentId }: { slug: string; departmentId?: string }) {
  const { data: products } = useSuspenseQuery(nearbyQuery(departmentId));
  const { data: everything } = useSuspenseQuery(productsQuery());
  const related = useMemo(() => {
    const here = products.find((p) => p.slug === slug)?.categoryId;
    const near = [...products].sort(
      (a, b) => Number(b.categoryId === here) - Number(a.categoryId === here),
    );
    return toProductViews(
      // As duas listas chegam em leituras diferentes: a mesma peça se reconhece pelo endereço.
      [...new Map([...near, ...everything].map((p) => [p.slug, p])).values()]
        .filter((p) => p.slug !== slug)
        .slice(0, 4),
    );
  }, [products, everything, slug]);

  if (related.length === 0) return null;

  return (
    <Section tone="lilas">
      <SectionHeading title="Combina com o que você viu" />
      <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
        {related.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
