import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  id,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "default" | "lilas";
}) {
  return (
    <section
      id={id}
      className={cn("py-14 md:py-20", tone === "lilas" && "bg-secondary", className)}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  description,
  as: Tag = "h2",
}: {
  title: string;
  description?: string;
  as?: "h1" | "h2";
}) {
  return (
    <header className="max-w-2xl">
      <Tag
        className={cn(
          "text-balance leading-[1.1]",
          Tag === "h1" ? "text-4xl md:text-6xl" : "text-3xl md:text-[2.75rem]",
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      ) : null}
    </header>
  );
}
