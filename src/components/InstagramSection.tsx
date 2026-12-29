import { Instagram } from "lucide-react";
import { site } from "@/data/site";
import { instagramHighlights } from "@/data/instagram-highlights";
import { Section, SectionHeading } from "@/components/Section";
import { ButtonAnchor } from "@/components/Button";
import { track } from "@/lib/analytics";

/**
 * Leva ao perfil e aos destaques. As publicações não são mais carregadas aqui
 * dentro: pesavam a página, seguiam a cliente e costumavam ficar em branco.
 */
export function InstagramSection() {
  if (!site.links.instagram) return null;
  const highlights = instagramHighlights.filter((h) => h.label);

  return (
    <Section tone="lilas" id="instagram">
      <SectionHeading
        title="Tem mais no Instagram"
        description="As novidades da loja aparecem primeiro no perfil @mora.feminina."
      />
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonAnchor
          href={site.links.instagram}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("instagram_click", { area: "perfil" })}
        >
          <Instagram className="h-5 w-5" aria-hidden="true" />
          Abrir o Instagram
        </ButtonAnchor>
        {highlights.map((highlight) => (
          <ButtonAnchor
            key={highlight.id}
            variant="outline"
            href={highlight.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("instagram_click", { highlight: highlight.id })}
          >
            {highlight.label}
          </ButtonAnchor>
        ))}
      </div>
    </Section>
  );
}
