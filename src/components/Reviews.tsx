import { Star } from "lucide-react";
import { site, testimonials } from "@/data/site";
import { Section } from "@/components/Section";

/** Só avaliações de verdade, com o texto que está no Google. */
export function Reviews() {
  const [first, ...others] = testimonials;
  if (!first) return null;
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <figure>
          <div className="flex gap-1 text-primary" role="img" aria-label="5 de 5 estrelas">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="h-6 w-6 fill-current" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="mt-6 text-balance font-display text-4xl leading-[1.12] md:text-6xl">
            “{first.text}”
          </blockquote>
          <figcaption className="mt-6 text-muted-foreground">
            Nota {site.rating.value.toLocaleString("pt-BR", { minimumFractionDigits: 1 })} em{" "}
            {site.rating.count} avaliações no{" "}
            <a
              href={site.links.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4"
            >
              {site.rating.source}
            </a>
          </figcaption>
        </figure>
        <ul className="self-end">
          {others.map((t) => (
            <li key={t.text} className="border-t border-border py-5 text-pretty last:border-b">
              “{t.text}”
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
