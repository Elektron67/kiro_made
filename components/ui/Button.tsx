import type { ButtonHTMLAttributes } from "react";
import { cn } from "./cn";

type Variant = "primary" | "secondary" | "danger";
type Size = "md" | "sm";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

const base =
  "skeuo-transition inline-flex items-center justify-center gap-2 rounded-xl font-semibold select-none " +
  "active:translate-y-[2px] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:translate-y-0";

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-2.5 text-base",
  sm: "min-h-9 px-3.5 py-1.5 text-sm",
};

/*
 * Raised glossy buttons. Gradient + inner top-left highlight + bottom-right shadow.
 * On press: inset shadow and a 2px shift down.
 */
const variants: Record<Variant, string> = {
  primary:
    "text-white text-emboss-dark border border-navy " +
    "bg-[linear-gradient(180deg,#4f86cf_0%,#1e5aa8_50%,#174a8c_100%)] " +
    "shadow-[inset_1px_1px_0_rgba(255,255,255,0.45),inset_0_-2px_0_rgba(15,47,92,0.35),3px_4px_8px_rgba(15,47,92,0.35)] " +
    "hover:bg-[linear-gradient(180deg,#5b91d8_0%,#2463b5_50%,#1a5199_100%)] " +
    "active:shadow-[inset_2px_3px_6px_rgba(15,47,92,0.55)] active:bg-[linear-gradient(180deg,#174a8c_0%,#1e5aa8_100%)]",
  secondary:
    "text-navy border border-[#b9cfeb] " +
    "bg-[linear-gradient(180deg,#ffffff_0%,#f7faff_55%,#e3eefc_100%)] " +
    "shadow-[inset_1px_1px_0_rgba(255,255,255,1),inset_0_-2px_0_rgba(15,47,92,0.08),3px_4px_8px_rgba(15,47,92,0.18)] " +
    "hover:bg-[linear-gradient(180deg,#ffffff_0%,#eef5ff_55%,#d9e8fb_100%)] " +
    "active:shadow-[inset_2px_3px_6px_rgba(15,47,92,0.22)] active:bg-[linear-gradient(180deg,#e3eefc_0%,#f7faff_100%)]",
  // Navy "switch" style. Stays within the blue palette; red is reserved for messages.
  danger:
    "text-white text-emboss-dark border border-[#081a35] " +
    "bg-[linear-gradient(180deg,#2c4a75_0%,#0f2f5c_55%,#0a2346_100%)] " +
    "shadow-[inset_1px_1px_0_rgba(255,255,255,0.3),inset_0_-2px_0_rgba(0,0,0,0.3),3px_4px_8px_rgba(15,47,92,0.35)] " +
    "hover:bg-[linear-gradient(180deg,#36588a_0%,#143a6f_55%,#0d2a52_100%)] " +
    "active:shadow-[inset_2px_3px_6px_rgba(0,0,0,0.5)]",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(base, sizes[size], variants[variant], className)}
      {...props}
    />
  );
}

/** Class string for links styled as buttons (e.g. next/link). */
export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, sizes[size], variants[variant], className);
}
