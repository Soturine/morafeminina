import { WhatsAppLink } from "@/components/WhatsAppLink";

export function EmptyState({
  title = "As peças estão chegando por aqui",
  text = "Enquanto isso, a loja mostra tudo o que tem pelo WhatsApp.",
  message,
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <div className="max-w-xl py-10">
      <h2 className="text-2xl md:text-3xl">{title}</h2>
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
