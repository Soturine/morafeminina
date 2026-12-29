import { useState } from "react";
import { site } from "@/data/site";
import { storePhotos } from "@/data/store-photos";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { Button, ButtonAnchor } from "@/components/Button";
import { SmartImage } from "@/components/SmartImage";
import { MapEmbed } from "@/components/MapEmbed";
import { track } from "@/lib/analytics";

export function StoreSection({
  as: Tag = "h2",
  withMap = false,
}: {
  as?: "h1" | "h2";
  withMap?: boolean;
}) {
  // O mapa do Google só carrega quando a pessoa pede.
  const [map, setMap] = useState(false);

  return (
    <section className="grid bg-secondary lg:grid-cols-2">
      <SmartImage
        src={storePhotos.fachada.src}
        alt="Fachada roxa da Mora Moda, na esquina da R. Santo Ivo"
        focus="50% 32%"
        className="aspect-square lg:aspect-auto lg:h-full lg:min-h-[36rem]"
      />
      <div className="flex flex-col justify-center px-5 py-14 md:px-8 lg:px-20 lg:py-24">
        <Tag className="text-balance text-4xl leading-[1.08] md:text-6xl">
          É a loja roxa da R. Santo Ivo
        </Tag>
        <address className="mt-6 text-lg not-italic leading-relaxed">
          {site.address.street}, {site.address.district}
          <br />
          {site.address.city} - {site.address.state}, {site.address.postalCode}
        </address>
        {site.openingHours.length > 0 ? (
          <ul className="mt-4 leading-relaxed text-muted-foreground">
            {site.openingHours.map((h) => (
              <li key={h.days}>
                {h.days}: {h.hours}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-muted-foreground">
            Antes de sair de casa, pergunte o horário pelo WhatsApp.
          </p>
        )}
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonAnchor
            href={site.links.googleDirections}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("directions_click")}
          >
            Como chegar
          </ButtonAnchor>
          <WhatsAppLink
            variant="outline"
            size="md"
            context="localizacao"
            message="Olá! Vi o site da Mora Moda e quero ir à loja. Qual é o horário de hoje?"
          >
            Perguntar o horário
          </WhatsAppLink>
        </div>
        {withMap ? (
          map ? (
            <MapEmbed className="mt-9 min-h-80 overflow-hidden" />
          ) : (
            <Button
              variant="ghost"
              size="sm"
              className="mt-5 self-start"
              onClick={() => setMap(true)}
            >
              Mostrar o mapa aqui
            </Button>
          )
        ) : null}
      </div>
    </section>
  );
}
