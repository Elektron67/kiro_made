import Link from "next/link";
import { buttonClasses, Container, Panel } from "@/components/ui";
import { PortfolioSection } from "@/components/portfolio/PortfolioSection";
import {
  defaultSettings,
  entriesFor,
  getPortfolioData,
  type PortfolioEntry,
} from "@/lib/portfolio/data";
import { getCurrentUser } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getCurrentUser();
  let settings = defaultSettings;
  let entries: PortfolioEntry[] = [];

  // Option A: portfolio rows are private and visible only to their owner.
  if (user) {
    const portfolio = await getPortfolioData(user.id);
    settings = portfolio.settings;
    entries = portfolio.entries;
  }

  return (
    <main className="pb-16 pt-4 sm:pb-20 sm:pt-7">
      <Container className="space-y-12 sm:space-y-16">
        {/* PRD F1: identity precedes navigation and all other content. */}
        <Panel as="header" className="relative overflow-hidden text-center">
          <div aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-white" />
          <h1 className="font-display text-4xl font-extrabold text-navy text-emboss sm:text-6xl lg:text-7xl">
            {settings.owner_name}
          </h1>
          <p className="mt-1 text-xl font-medium text-royal sm:text-2xl">{settings.tagline}</p>
        </Panel>

        <nav aria-label="Main navigation" className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-royal sm:justify-start">
            <a href="#projects" className="hover:text-navy">Projects</a>
            <a href="#events" className="hover:text-navy">Events</a>
            <a href="#certifications" className="hover:text-navy">Certifications</a>
          </div>
          <Link href={user ? "/admin" : "/login"} className={buttonClasses("secondary", "sm")}>
            <span aria-hidden="true">{user ? "⚙" : "⌁"}</span>
            {user ? "Open dashboard" : "Admin sign in"}
          </Link>
        </nav>

        <section aria-labelledby="intro-title" className="mx-auto max-w-3xl text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-royal">Portfolio</p>
          <h2 id="intro-title" className="font-display text-3xl font-bold text-navy sm:text-4xl">
            Building, learning and showing up.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#365578] sm:text-lg">
            A collection of {settings.owner_name}&apos;s projects, community events and professional certifications.
          </p>
          {!user && (
            <p className="mt-3 text-sm text-[#496789]">Sign in to view your private portfolio content.</p>
          )}
        </section>

        <div className="space-y-16 sm:space-y-20">
          <PortfolioSection
            id="projects"
            title="Projects"
            emptyMessage="Projects are on the way."
            entries={entriesFor(entries, "project")}
          />
          <PortfolioSection
            id="events"
            title="Events"
            emptyMessage="No events have been added yet."
            entries={entriesFor(entries, "event")}
          />
          <PortfolioSection
            id="certifications"
            title="Certifications"
            emptyMessage="Certifications will appear here."
            entries={entriesFor(entries, "certification")}
          />
        </div>

        <footer className="border-t border-[#b9cfeb] pt-6 text-center text-sm text-[#496789]">
          <p>{settings.owner_name} · {settings.tagline}</p>
        </footer>
      </Container>
    </main>
  );
}
