import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Button,
  Container,
  Input,
  Label,
  Message,
  Panel,
  PhotoCard,
  Plaque,
  Select,
  Textarea,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

/** Placeholder photo so the style guide needs no uploads or network. */
function SamplePhoto({ label, id }: { label: string; id: string }) {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} className="h-full w-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8EC5FF" />
          <stop offset="1" stopColor="#1E5AA8" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      <circle cx="300" cy="80" r="36" fill="#FFFFFF" opacity="0.85" />
      <path d="M0 300 L120 170 L200 240 L280 150 L400 280 L400 300 Z" fill="#0F2F5C" opacity="0.75" />
    </svg>
  );
}

const swatches = [
  { name: "Royal", hex: "#1E5AA8", className: "bg-royal", text: "text-white" },
  { name: "Navy", hex: "#0F2F5C", className: "bg-navy", text: "text-white" },
  { name: "Sky", hex: "#8EC5FF", className: "bg-sky", text: "text-navy" },
  { name: "Ice", hex: "#E6F1FF", className: "bg-ice", text: "text-navy" },
  { name: "White", hex: "#FFFFFF", className: "bg-white", text: "text-navy" },
  { name: "Off-white", hex: "#F7FAFF", className: "bg-offwhite", text: "text-navy" },
];

export default function StyleGuidePage() {
  // Development aid only. Hidden in production builds.
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="py-10 sm:py-14">
      <Container className="space-y-12">
        <Panel as="header" className="text-center">
          <h1 className="font-display text-4xl font-extrabold text-navy text-emboss sm:text-6xl">Style guide</h1>
          <p className="mt-2 text-xl font-medium text-royal sm:text-2xl">Blue and white skeuomorphic components</p>
        </Panel>

        <section aria-labelledby="sg-colors" className="space-y-5">
          <Plaque id="sg-colors">Colors</Plaque>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {swatches.map((s) => (
              <li key={s.name} className="skeuo-raised overflow-hidden rounded-xl">
                <div className={`${s.className} ${s.text} flex h-20 items-end p-2 text-sm font-semibold`}>
                  {s.name}
                </div>
                <div className="px-3 py-2 font-mono text-sm">{s.hex}</div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sg-type" className="space-y-5">
          <Plaque id="sg-type">Typography</Plaque>
          <Panel className="space-y-3">
            <p className="font-display text-4xl font-extrabold text-navy text-emboss sm:text-7xl">Jerome</p>
            <p className="text-xl font-medium text-royal sm:text-2xl">Aspiring Developer</p>
            <p className="text-base">
              Body and captions use Inter at 16px minimum, navy on white or ice for at least 4.5:1 contrast.
            </p>
          </Panel>
        </section>

        <section aria-labelledby="sg-buttons" className="space-y-5">
          <Plaque id="sg-buttons">Buttons</Plaque>
          <Panel className="flex flex-wrap items-center gap-4">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Delete</Button>
            <Button size="sm">Small</Button>
            <Button disabled>Disabled</Button>
          </Panel>
        </section>

        <section aria-labelledby="sg-inputs" className="space-y-5">
          <Plaque id="sg-inputs">Inputs</Plaque>
          <Panel className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="sg-email">Email</Label>
              <Input id="sg-email" type="email" placeholder="you@example.com" />
            </div>
            <div>
              <Label htmlFor="sg-section">Section</Label>
              <Select id="sg-section" defaultValue="project">
                <option value="project">Projects</option>
                <option value="event">Events</option>
                <option value="certification">Certifications</option>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="sg-caption">Caption</Label>
              <Textarea id="sg-caption" maxLength={200} placeholder="Describe this entry" />
            </div>
            <div>
              <Label htmlFor="sg-invalid">Invalid field</Label>
              <Input id="sg-invalid" aria-invalid="true" defaultValue="not-an-email" />
            </div>
          </Panel>
        </section>

        <section aria-labelledby="sg-messages" className="space-y-5">
          <Plaque id="sg-messages">Messages</Plaque>
          <div className="space-y-3">
            <Message tone="success">Entry saved.</Message>
            <Message tone="error">Invalid email or password</Message>
            <Message tone="info">No projects yet. Check back soon.</Message>
          </div>
        </section>

        <section aria-labelledby="sg-cards" className="space-y-5">
          <Plaque id="sg-cards">Photo cards</Plaque>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {["Weather dashboard app", "Hackathon 2026", "Cloud practitioner"].map((caption, i) => (
              <li key={caption}>
                <PhotoCard caption={caption} photo={<SamplePhoto label={caption} id={`sample-${i}`} />} />
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </main>
  );
}
