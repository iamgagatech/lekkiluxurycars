import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  children?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div className={cn("mb-12 md:mb-16", centered ? "text-center" : "text-left")}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-display text-4xl md:text-5xl font-medium text-cream leading-[1.05] tracking-tight">
        {title}
      </h2>
      <div className={cn("gold-rule mt-6 mb-6", centered && "mx-auto")} />
      {description && (
        <p
          className={cn(
            "text-muted text-base leading-relaxed max-w-2xl font-light",
            centered && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
