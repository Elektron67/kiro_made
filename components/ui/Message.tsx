import type { ReactNode } from "react";
import { cn } from "./cn";

type MessageProps = {
  tone: "success" | "error" | "info";
  children: ReactNode;
  className?: string;
};

const tones = {
  success: "border-success/40 bg-success-bg text-success",
  error: "border-error/40 bg-error-bg text-error",
  info: "border-[#b9cfeb] bg-offwhite text-navy",
};

/** Inset status message. Red/green appear only here, per the palette rules. */
export function Message({ tone, children, className }: MessageProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-lg border px-4 py-3 text-base font-medium",
        "shadow-[inset_1px_1px_3px_rgba(15,47,92,0.12)]",
        tones[tone],
        className,
      )}
    >
      {children}
    </div>
  );
}
