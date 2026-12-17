import type { ReactNode } from "react";
import { cn } from "./cn";

/** Centered wrapper, max content width 1200px (PRD 5.4). */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6", className)}>{children}</div>;
}
