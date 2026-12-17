import { createClient } from "@/lib/supabase/server";
import type { Entry, EntrySection, SiteSettings } from "@/types/database";

export type PortfolioEntry = Entry & { signedImageUrl: string | null };

export type PortfolioData = {
  settings: Pick<SiteSettings, "owner_name" | "tagline">;
  entries: PortfolioEntry[];
};

export const defaultSettings = {
  owner_name: "Jerome",
  tagline: "Aspiring Developer",
};

export async function getPortfolioData(userId: string): Promise<PortfolioData> {
  const supabase = await createClient();
  const [{ data: settings }, { data: entries, error }] = await Promise.all([
    supabase
      .from("site_settings")
      .select("owner_name, tagline")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("entries")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false }),
  ]);

  if (error) throw new Error("Unable to load portfolio entries.");

  const withUrls = await Promise.all(
    (entries ?? []).map(async (entry) => {
      const { data } = await supabase.storage
        .from("portfolio-images")
        .createSignedUrl(entry.image_url, 60 * 60);
      return { ...entry, signedImageUrl: data?.signedUrl ?? null };
    }),
  );

  return { settings: settings ?? defaultSettings, entries: withUrls };
}

export function entriesFor(entries: PortfolioEntry[], section: EntrySection) {
  return entries.filter((entry) => entry.section === section);
}

export async function getOwnedEntry(userId: string, entryId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("entries")
    .select("*")
    .eq("id", entryId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw new Error("Unable to load the entry.");
  return data;
}
