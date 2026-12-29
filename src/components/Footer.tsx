import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { track } from "@/lib/analytics";

const LINKS = [
  { label: "Feminino", to: "/feminino" },
  { label: "Infantil", to: "/infantil" },
  { label: "Novidades", to: "/novidades" },
  { label: "Sobre a loja", to: "/sobre" },
  { label: "Fotos da loja", to: "/galeria" },
  { label: "Como chegar", to: "/contato" },
] as const;

export function Footer() {
  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  return (
    <footer className="bg-fachada-escura text-white">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="max-w-sm font-display text-4xl leading-[1.1]">
            Ficou na dúvida? A gente ajuda.
          </p>
          <WhatsAppLink variant="claro" size="md" className="mt-7" context="footer">
            Falar com a loja
          </WhatsAppLink>
        </div>

        <nav aria-label="Rodapé">
          <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
            {LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic leading-relaxed">
          <p>{site.address.street}</p>
          <p>
            {site.address.district}, {site.address.city} - {site.address.state}
          </p>
          <a href={`tel:${site.phone.e164}`} className={link}>
            {site.phone.display}
          </a>
          <br />
          {site.links.instagram ? (
            <a
              href={site.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("instagram_click")}
              className={link}
            >
              Instagram da loja
            </a>
          ) : null}
        </address>
      </div>
      <p className="shell border-t border-white/20 py-6 text-sm text-white/80">
        © {new Date().getFullYear()} {site.name}. As compras são combinadas pelo WhatsApp ou na
        loja.
      </p>
    </footer>
  );
}
