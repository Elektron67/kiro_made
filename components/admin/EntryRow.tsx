import Image from "next/image";
import Link from "next/link";
import { buttonClasses } from "@/components/ui";
import { DeleteEntryButton } from "./DeleteEntryButton";
import type { PortfolioEntry } from "@/lib/portfolio/data";

export function EntryRow({ entry }: { entry: PortfolioEntry }) {
  return (
    <li className="skeuo-raised flex flex-col gap-4 rounded-xl p-4 sm:flex-row sm:items-center">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-md border-4 border-white bg-ice shadow-[2px_3px_8px_rgba(15,47,92,0.2)] sm:w-28">
        {entry.signedImageUrl ? (
          <Image src={entry.signedImageUrl} alt={entry.caption} fill sizes="112px" className="object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-xs text-[#496789]">No image</div>
        )}
      </div>
      <p className="min-w-0 flex-1 break-words font-medium text-navy">{entry.caption}</p>
      <div className="flex shrink-0 gap-2">
        <Link href={`/admin/entries/${entry.id}/edit`} className={buttonClasses("secondary", "sm")}>Edit</Link>
        <DeleteEntryButton id={entry.id} caption={entry.caption} />
      </div>
    </li>
  );
}
