import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { EntryForm } from "@/components/admin/EntryForm";
import { Container, Panel } from "@/components/ui";
import { getCurrentUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Add entry | Jerome" };

export default async function NewEntryPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="py-8 sm:py-12">
      <Container className="max-w-2xl">
        <Panel>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-royal">Dashboard</p>
          <h1 className="mt-1 font-display text-4xl font-extrabold text-navy text-emboss">Add an entry</h1>
          <p className="mb-8 mt-2 text-[#496789]">Upload a photo and caption for your portfolio.</p>
          <EntryForm mode="create" />
        </Panel>
      </Container>
    </main>
  );
}
