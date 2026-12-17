import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/AuthForm";
import { Container, Message, Panel } from "@/components/ui";
import { getCurrentUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Create account | Jerome" };

export default async function SignupPage() {
  const user = await getCurrentUser();
  if (user) redirect("/admin");
  const enabled = process.env.ALLOW_PUBLIC_SIGNUP !== "false";

  return (
    <main className="flex min-h-screen items-center py-10 sm:py-16">
      <Container className="max-w-lg">
        <Link href="/" className="mb-5 inline-flex items-center gap-2 font-semibold text-royal hover:text-navy">
          <span aria-hidden="true">←</span> Back to portfolio
        </Link>
        <Panel>
          <div className="mb-7 text-center">
            <h1 className="font-display text-4xl font-extrabold text-navy text-emboss">Create account</h1>
            <p className="mt-2 text-base text-[#496789]">Use email and password to create your portfolio account.</p>
          </div>
          {!enabled && (
            <Message tone="info" className="mb-5">
              Public registration is disabled. Jerome can create accounts from the Supabase dashboard.
            </Message>
          )}
          <AuthForm mode="signup" signupEnabled={enabled} />
        </Panel>
      </Container>
    </main>
  );
}
