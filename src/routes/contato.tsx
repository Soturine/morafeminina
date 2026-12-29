import { createFileRoute } from "@tanstack/react-router";
import { StoreSection } from "@/components/StoreSection";
import { PhotoGallery } from "@/components/PhotoGallery";

const title = "Localização e Contato | Mora Moda Feminina e Infantil em Jacareí";
const description =
  "Mora Moda fica na R. Santo Ivo, 504 - Cidade Salvador, Jacareí - SP. Compre na loja, retire seu pedido ou consulte entrega. WhatsApp (12) 98145-3977.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contato" },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <>
      <StoreSection as="h1" withMap />
      <PhotoGallery headingAs="h2" title="A loja por dentro" initialCount={8} />
    </>
  );
}
