import { createFileRoute } from "@tanstack/react-router";
import { storePhotos } from "@/data/store-photos";
import { SmartImage } from "@/components/SmartImage";
import { site } from "@/data/site";
import { Section, SectionHeading } from "@/components/Section";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ButtonLink } from "@/components/Button";

const title = "Sobre a Mora Moda | Loja de Roupas em Jacareí";
const description =
  "Conheça a Mora Moda Feminina e Infantil: variedade, qualidade e preços acessíveis em moda feminina e infantil para as famílias de Jacareí - SP.";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/sobre" },
    ],
    links: [{ rel: "canonical", href: "/sobre" }],
  }),
  component: SobrePage,
});

function SobrePage() {
  return (
    <Section className="pt-10 md:pt-14">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <SectionHeading as="h1" title={site.about.title} />
          <div className="mt-6 max-w-xl space-y-5 text-pretty text-lg leading-relaxed">
            <p>{site.about.text}</p>
            <p>
              A loja fica na Cidade Salvador, em Jacareí, e atende quem prefere comprar
              pessoalmente, retirar o pedido ou consultar a possibilidade de entrega.
            </p>
            {site.institutional.story ? <p>{site.institutional.story}</p> : null}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to="/contato">Ver como chegar</ButtonLink>
            <WhatsAppLink variant="outline" size="md" context="sobre">
              Falar no WhatsApp
            </WhatsAppLink>
          </div>
        </div>
        <SmartImage
          src={storePhotos.fachada.src}
          alt={storePhotos.fachada.alt}
          focus="50% 40%"
          eager
          className="aspect-4/5"
        />
      </div>
      <ul className="mt-14 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
        {[
          storePhotos.interiorAraras,
          storePhotos.femininoVestidos,
          storePhotos.infantilFesta,
          storePhotos.manequimLook,
        ].map((photo) => (
          <li key={photo.id}>
            <SmartImage src={photo.src} alt={photo.alt} className="aspect-3/4" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
