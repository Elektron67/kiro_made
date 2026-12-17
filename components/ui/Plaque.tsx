import type { ReactNode } from "react";
import { cn } from "./cn";

type PlaqueProps = {
  children: ReactNode;
  /** Heading level. Defaults to h2 (section headings). */
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
};

/**
 * Embossed plaque for section headings: beveled royal-blue label with white engraved text.
 * White text sits only on royal blue/navy, per the palette rules.
 */
export function Plaque({ children, as: Tag = "h2", id, className }: PlaqueProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative inline-flex items-center gap-3 rounded-lg border border-navy px-6 py-2",
        "bg-[linear-gradient(180deg,#3f78c4_0%,#1e5aa8_55%,#184c90_100%)]",
        "shadow-[inset_1px_1px_0_rgba(255,255,255,0.4),inset_-1px_-2px_0_rgba(15,47,92,0.45),3px_5px_10px_rgba(15,47,92,0.3)]",
        "font-display text-2xl font-bold tracking-wide text-white text-emboss-dark sm:text-3xl",
        className,
      )}
    >
      {/* Decorative "screws" at each end */}
      <span
        aria-hidden="true"
        className="size-2.5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff,#8ec5ff_45%,#0f2f5c)] shadow-[1px_1px_1px_rgba(0,0,0,0.4)]"
      />
      {children}
      <span
        aria-hidden="true"
        className="size-2.5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff,#8ec5ff_45%,#0f2f5c)] shadow-[1px_1px_1px_rgba(0,0,0,0.4)]"
      />
    </Tag>
  );
}
