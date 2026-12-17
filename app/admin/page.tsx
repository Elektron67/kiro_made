import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { logout } from "@/app/auth/actions";
import { EntryRow } from "@/components/admin/EntryRow";
import { Button, buttonClasses, Container, Message, Panel, Plaque } from "@/components/ui";
import { entriesFor, getPortfolioData } from "@/lib/portfolio/data";
import { getCurrentUser } from "@/lib/supabase/server";
import type { EntrySection } from "@/types/database";

export const metadata: Metadata = { title: "Dashboard | Jerome" };
export const dynamic = "force-dynamic";

const sections: Array<{ name: string; key: EntrySection; symbol: string }> = [
  { name: "Projects", key: "project", symbol: "◇" },
  { name: "Events", key: "event", symbol: "◉" },
  { name: "Certifications", key: "certification", symbol: "✦" },
];

const messages: Record<string, { tone: "success" | "error"; text: string }> = {
  created: { tone: "success", text: "Entry added successfully." },
  updated: { tone: "success", text: "Entry updated successfully." },
  deleted: { tone: "success", text: "Entry and photo deleted." },
  "not-found": { tone: "error", text: "That entry was not found." },
  "delete-error": { tone: "error", text: "The entry could not be deleted." },
};

type AdminPageProps = { searchParams: Promise<{ message?: string }> };

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const [{ message }, portfolio] = await Promise.all([searchParams, getPortfolioData(user.id)]);
  const notice = message ? messages[message] : undefined;

  return (
    <main className="pb-16 pt-4 sm:pt-7">
      <Container className="space-y-8">
        <Panel as="header" className="relative overflow-hidden">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-royal">Control panel</p>
              <h1 className="mt-1 font-display text-4xl font-extrabold text-navy text-emboss sm:text-5xl">
                Portfolio dashboard
              </h1>
              <p className="mt-2 text-sm text-[#496789]">Signed in as {user.email ?? "administrator"}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/" className={buttonClasses("secondary", "sm")}>View site</Link>
              <form action={logout}>
                <Button type="submit" variant="danger" size="sm">Sign out</Button>
              </form>
            </div>
          </div>
        </Panel>

        {notice && <Message tone={notice.tone}>{notice.text}</Message>}

        <section aria-labelledby="overview-title">
          <h2 id="overview-title" className="sr-only">Portfolio overview</h2>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {sections.map((section) => {
              const count = entriesFor(portfolio.entries, section.key).length;
              return (
                <div key={section.key} className="skeuo-raised rounded-xl p-5">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-[#496789]">
                    <span aria-hidden="true" className="text-xl text-royal">{section.symbol}</span>
                    {section.name}
                  </dt>
                  <dd className="mt-2 font-display text-4xl font-bold text-navy text-emboss">{count}</dd>
                </div>
              );
            })}
          </dl>
        </section>

        <section aria-labelledby="manage-title" className="space-y-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <Plaque id="manage-title">Manage entries</Plaque>
            <Link href="/admin/entries/new" className={buttonClasses("primary")}>
              <span aria-hidden="true">＋</span> Add entry
            </Link>
          </div>

          <div className="space-y-6">
            {sections.map((section) => {
              const entries = entriesFor(portfolio.entries, section.key);
              return (
                <section key={section.key} aria-labelledby={`${section.key}-title`} className="rounded-2xl">
                  <div className="skeuo-raised flex items-center justify-between gap-4 rounded-xl px-5 py-4">
                    <h3 id={`${section.key}-title`} className="font-display text-2xl font-bold text-navy">{section.name}</h3>
                    <span className="rounded-full border border-[#b9cfeb] bg-ice px-3 py-1 text-xs font-bold text-royal">
                      {entries.length} {entries.length === 1 ? "entry" : "entries"}
                    </span>
                  </div>
                  {entries.length ? (
                    <ul className="mt-3 space-y-3">
                      {entries.map((entry) => <EntryRow key={entry.id} entry={entry} />)}
                    </ul>
                  ) : (
                    <div className="skeuo-inset mt-3 rounded-xl px-5 py-8 text-center">
                      <p className="font-semibold text-navy">Nothing here yet</p>
                      <p className="mt-1 text-sm text-[#496789]">Add your first {section.name.toLowerCase().replace(/s$/, "")}.</p>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </section>
      </Container>
    </main>
  );
}
