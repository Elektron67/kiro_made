import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";
import { cn } from "./cn";

/*
 * Recessed fields: inner shadow, subtle blue glow on focus.
 * Callers must pair every field with a <Label> (or aria-label).
 */
const field =
  "skeuo-inset skeuo-transition block w-full rounded-lg px-3.5 py-2.5 text-base text-navy placeholder:text-[#5a7398] " +
  "focus:outline-none focus-visible:outline-none focus:border-royal " +
  "focus:shadow-[inset_2px_2px_5px_rgba(15,47,92,0.16),0_0_0_3px_rgba(142,197,255,0.9),0_0_12px_rgba(30,90,168,0.35)] " +
  "aria-[invalid=true]:border-error disabled:opacity-60";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(field, "min-h-11", className)} {...props} />;
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(field, "min-h-28 resize-y", className)} {...props} />;
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(field, "min-h-11 cursor-pointer", className)} {...props}>
      {children}
    </select>
  );
}

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("mb-1.5 block text-sm font-semibold text-navy", className)} {...props} />;
}
