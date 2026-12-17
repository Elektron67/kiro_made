import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jerome | Aspiring Developer",
  description: "Projects, events and certifications by Jerome, an aspiring developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
