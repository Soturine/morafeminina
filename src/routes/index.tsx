import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { demoPhotos } from "@/data/demo-photos";
import { storePhotos } from "@/data/store-photos";
import { bestSellersQuery, newProductsQuery, departmentsQuery } from "@/features/catalog/queries";
import { toProductViews } from "@/features/catalog/view-model";
import { SmartImage } from "@/components/SmartImage";
import { ButtonLink } from "@/components/Button";
import { Pieces } from "@/components/Pieces";
import { ProductCard } from "@/components/ProductCard";
import { Rack } from "@/components/Rack";
import { Reviews } from "@/components/Reviews";
import { StoreSection } from "@/components/StoreSection";
import { Section, SectionHeading } from "@/components/Section";
import { cn } from "@/lib/utils";

const title = "Mora Moda Feminina e Infantil | Moda em Jacareí";
const description =
  "Moda feminina e infantil em Jacareí com variedade, qualidade e ótimos preços. Compre na loja, consulte retirada ou entrega e fale conosco pelo WhatsApp.";

export const Route = createFileRoute("/")({
  // Falha aqui não derruba a página: `prefetchQuery` não lança e as peças avisam no lugar delas.
  loader: async ({ context: { queryClient } }) => {
    await Promise.all([
      queryClient.prefetchQuery(newProductsQuery({ limit: 12 })),
      queryClient.prefetchQuery(bestSellersQuery(4)),
      queryClient.prefetchQuery(departmentsQuery()),
    ]);
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Hero() {
  return (
    <section className="grid bg-primary text-white lg:min-h-[min(44rem,calc(100svh-7.5rem))] lg:grid-cols-[1.05fr_1fr]">
      <div className="flex flex-col justify-center px-5 py-12 md:px-8 lg:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">
        <h1 className="max-w-[11ch] text-balance text-[clamp(2.75rem,6.2vw,5.5rem)] leading-[1.02]">
          Moda para viver todos os seus momentos
        </h1>
        <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-white/85 lg:text-xl">
          Roupa feminina e infantil, de Jacareí. Escolha aqui, confirme pelo WhatsApp e busque na
          loja.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink to="/feminino" variant="claro" size="lg">
            Ver roupas femininas
          </ButtonLink>
          <ButtonLink to="/infantil" variant="contorno" size="lg">
            Ver infantil
          </ButtonLink>
        </div>
      </div>
      <div className="hero-foto min-h-[24rem] overflow-hidden max-lg:-order-1 max-lg:aspect-5/4 max-lg:min-h-0">
        <SmartImage
          src={demoPhotos.camisaAmarela.src}
          alt={demoPhotos.camisaAmarela.alt}
          focus="66% 30%"
          eager
          className="h-full w-full"
        />
      </div>
    </section>
  );
}

/** Foto de cada departamento; departamento novo aparece mesmo sem foto própria. */
const DEPARTMENT_PHOTOS: Record<string, { src: string; alt: string; focus?: string }> = {
  feminino: demoPhotos.arara,
  infantil: storePhotos.infantilFesta,
  bebe: storePhotos.infantilBodies,
  enxoval: storePhotos.enxovalPrateleiras,
  acessorios: demoPhotos.bolsaFlorida,
};

function Departments() {
  const { data } = useSuspenseQuery(departmentsQuery());
  return (
    <Section>
      <SectionHeading title="Para quem é a roupa?" />
      <ul className="mt-10 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4 lg:grid-rows-2">
        {data.map((department, i) => {
          const photo = DEPARTMENT_PHOTOS[department.slug] ?? demoPhotos.arara;
          return (
            <li
              key={department.id}
              className={cn(
                "min-w-0",
                i === 0 && "col-span-2 row-span-2",
                // Sobrou um lugar na última fileira: a última foto ocupa os dois.
                i > 0 && i === data.length - 1 && data.length % 2 === 0 && "col-span-2",
              )}
            >
              <Link
                to="/catalogo/$slug"
                params={{ slug: department.slug }}
                className={cn(
                  "group relative block h-full overflow-hidden",
                  i === 0 ? "aspect-4/5 lg:aspect-auto" : "h-64 md:h-80",
                )}
              >
                <SmartImage
                  src={photo.src}
                  alt=""
                  focus={photo.focus}
                  className="absolute inset-0"
                  imgClassName="transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 bg-background pr-6 pt-3 font-display leading-none transition-[padding] duration-300 ease-out group-hover:pr-10",
                    i === 0 ? "text-4xl md:text-6xl" : "text-2xl md:text-3xl",
                  )}
                >
                  {department.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

const STEPS = [
  {
    title: "Escolha as peças",
    text: "Toque no botão de mais e diga o seu tamanho. Não sabe? A loja ajuda.",
  },
  {
    title: "Mande pelo WhatsApp",
    text: "Vai uma mensagem só, já escrita, com tudo o que você escolheu.",
  },
  {
    title: "Busque na loja",
    text: "A loja confirma o preço e separa para você. Ou combine a entrega.",
  },
];

function HowItWorks() {
  return (
    <Section tone="lilas">
      <SectionHeading title="Como comprar" />
      <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
        {STEPS.map((step, i) => (
          <li key={step.title} className="grid grid-cols-[3.25rem_1fr] gap-x-4 md:block">
            <span aria-hidden="true" className="font-display text-6xl leading-[0.85] text-primary">
              {i + 1}
            </span>
            <div className="md:mt-6">
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-1.5 max-w-xs text-pretty text-muted-foreground">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** Sem novidade nos últimos dias, a arara não aparece: peça antiga não vira "acabou de chegar". */
function Arrivals() {
  const { data } = useSuspenseQuery(newProductsQuery({ limit: 12 }));
  if (data.length === 0) return null;
  return (
    <section className="pt-14 md:pt-20" aria-label="Peças que chegaram agora">
      <Rack products={toProductViews(data)} />
    </section>
  );
}

/** Só existe com venda de verdade contada no Mora. */
function BestSellers() {
  const { data } = useSuspenseQuery(bestSellersQuery(4));
  if (data.length === 0) return null;
  return (
    <Section>
      <SectionHeading title="As mais vendidas" />
      <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
        {toProductViews(data).map((p) => (
          <li key={p.id}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Pieces className="shell">
        <Arrivals />
        <Departments />
        <BestSellers />
      </Pieces>
      <HowItWorks />
      <Reviews />
      <StoreSection />
    </>
  );
}
