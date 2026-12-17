import Image from "next/image";
import { PhotoCard, Plaque } from "@/components/ui";
import type { PortfolioEntry } from "@/lib/portfolio/data";

type PortfolioSectionProps = {
  id: string;
  title: string;
  emptyMessage: string;
  entries?: PortfolioEntry[];
};

export function PortfolioSection({
  id,
  title,
  emptyMessage,
  entries = [],
}: PortfolioSectionProps) {
  return (
    <section aria-labelledby={id} className="scroll-mt-6 space-y-6">
      <div className="flex justify-center sm:justify-start">
        <Plaque id={id}>{title}</Plaque>
      </div>

      {entries.length > 0 ? (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <li key={entry.id}>
              <PhotoCard
                caption={entry.caption}
                photo={
                  entry.signedImageUrl ? (
                    <Image
                      src={entry.signedImageUrl}
                      alt={entry.caption}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="grid h-full place-items-center text-sm font-semibold text-[#496789]">
                      Image unavailable
                    </div>
                  )
                }
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="skeuo-inset grid min-h-44 place-items-center rounded-2xl p-8 text-center">
          <div>
            <div
              className="mx-auto mb-3 grid size-12 place-items-center rounded-full border border-[#b9cfeb] bg-white text-2xl shadow-[inset_1px_1px_0_#fff,2px_3px_6px_rgba(15,47,92,0.16)]"
              aria-hidden="true"
            >
              ✦
            </div>
            <p className="font-semibold text-navy">{emptyMessage}</p>
            <p className="mt-1 text-sm text-[#496789]">New work will appear here.</p>
          </div>
        </div>
      )}
    </section>
  );
}
