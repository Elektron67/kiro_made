import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { EntryForm } from "@/components/admin/EntryForm";
import { Container, Panel } from "@/components/ui";
import { getOwnedEntry } from "@/lib/portfolio/data";
import { createClient, getCurrentUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Edit entry | Jerome" };

type EditEntryPageProps = { params: Promise<{ id: string }> };

export default async function EditEntryPage({ params }: EditEntryPageProps) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const entry = await getOwnedEntry(user.id, id);
  if (!entry) notFound();

  const supabase = await createClient();
  const { data } = await supabase.storage.from("portfolio-images").createSignedUrl(entry.image_url, 3600);

  return (
    <main className="py-8 sm:py-12">
      <Container className="max-w-2xl">
        <Panel>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-royal">Dashboard</p>
          <h1 className="mt-1 font-display text-4xl font-extrabold text-navy text-emboss">Edit entry</h1>
          <p className="mb-8 mt-2 text-[#496789]">Update the section, caption or photo.</p>
          <EntryForm mode="edit" entry={{ ...entry, signedImageUrl: data?.signedUrl ?? null }} />
        </Panel>
      </Container>
    </main>
  );
}
