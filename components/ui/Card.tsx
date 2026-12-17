import type { ReactNode } from "react";
import { cn } from "./cn";

type PhotoCardProps = {
  /** Photo element (e.g. next/image or <img>). The frame handles sizing. */
  photo: ReactNode;
  caption: string;
  className?: string;
};

/**
 * A printed photo: white border, soft drop shadow, slight lift on hover.
 */
export function PhotoCard({ photo, caption, className }: PhotoCardProps) {
  return (
    <figure
      className={cn(
        "skeuo-transition group rounded-md bg-white p-3 pb-4 border border-[#d8e6f7]",
        "shadow-[inset_1px_1px_0_#fff,4px_6px_14px_rgba(15,47,92,0.18),1px_2px_3px_rgba(15,47,92,0.12)]",
        "hover:-translate-y-1 hover:shadow-[inset_1px_1px_0_#fff,6px_12px_22px_rgba(15,47,92,0.22),2px_3px_5px_rgba(15,47,92,0.12)]",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-ice shadow-[inset_1px_1px_3px_rgba(15,47,92,0.25)]">
        {photo}
      </div>
      <figcaption className="mt-3 px-1 text-base leading-snug text-navy">{caption}</figcaption>
    </figure>
  );
}

type PanelProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header";
};

/** A raised plate/panel. Used for the header block and form containers. */
export function Panel({ children, className, as: Tag = "div" }: PanelProps) {
  return <Tag className={cn("skeuo-raised rounded-2xl p-6 sm:p-8", className)}>{children}</Tag>;
}
