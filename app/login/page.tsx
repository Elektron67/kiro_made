import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/AuthForm";
import { Container, Message, Panel } from "@/components/ui";
import { getCurrentUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Sign in | Jerome" };

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const [user, params] = await Promise.all([getCurrentUser(), searchParams]);
  if (user) redirect("/admin");

  return (
    <main className="flex min-h-screen items-center py-10 sm:py-16">
      <Container className="max-w-lg">
        <Link href="/" className="mb-5 inline-flex items-center gap-2 font-semibold text-royal hover:text-navy">
          <span aria-hidden="true">←</span> Back to portfolio
        </Link>
        <Panel className="relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-sky via-white to-sky" />
          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full border border-[#b9cfeb] bg-white text-2xl shadow-[inset_1px_1px_0_#fff,3px_4px_8px_rgba(15,47,92,0.2)]" aria-hidden="true">🔐</div>
            <h1 className="font-display text-4xl font-extrabold text-navy text-emboss">Welcome back</h1>
            <p className="mt-2 text-base text-[#496789]">Sign in to manage Jerome&apos;s portfolio.</p>
          </div>
          {params.error === "confirmation" && (
            <Message tone="error" className="mb-5">The confirmation link is invalid or has expired.</Message>
          )}
          <AuthForm mode="login" signupEnabled={process.env.ALLOW_PUBLIC_SIGNUP !== "false"} />
        </Panel>
      </Container>
    </main>
  );
}
