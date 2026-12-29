import { WhatsAppLink } from "@/components/WhatsAppLink";

export function EmptyState({
  as: Title = "h2",
  title = "As peças estão chegando por aqui",
  text = "Enquanto isso, a loja mostra tudo o que tem pelo WhatsApp.",
  message,
}: {
  as?: "h1" | "h2";
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <div className="max-w-xl py-10">
      <Title className="text-2xl md:text-3xl">{title}</Title>
      <p className="mt-3 text-muted-foreground">{text}</p>
      <WhatsAppLink
        size="md"
        className="mt-6"
        context="empty_state"
        {...(message ? { message } : {})}
      >
        Perguntar no WhatsApp
      </WhatsAppLink>
    </div>
  );
}
