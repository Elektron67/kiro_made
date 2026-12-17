"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, signup, type AuthState } from "@/app/auth/actions";
import { Button, Input, Label, Message } from "@/components/ui";

type AuthFormProps = {
  mode: "login" | "signup";
  signupEnabled?: boolean;
};

const initialState: AuthState = {};

export function AuthForm({ mode, signupEnabled = false }: AuthFormProps) {
  const action = mode === "login" ? login : signup;
  const [state, formAction, pending] = useActionState(action, initialState);
  const signingUp = mode === "signup";

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          placeholder="jerome@example.com"
        />
      </div>
      <div>
        <div className="mb-1.5 flex items-baseline justify-between gap-3">
          <Label htmlFor="password" className="mb-0">Password</Label>
          {signingUp && <span className="text-xs text-[#496789]">8 characters minimum</span>}
        </div>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete={signingUp ? "new-password" : "current-password"}
          minLength={signingUp ? 8 : undefined}
          required
        />
      </div>

      {state.message && (
        <Message tone={state.status === "success" ? "success" : "error"}>{state.message}</Message>
      )}

      <Button type="submit" className="w-full" disabled={pending || (signingUp && !signupEnabled)}>
        {pending ? "Please wait…" : signingUp ? "Create account" : "Sign in"}
      </Button>

      <p className="text-center text-sm text-[#496789]">
        {signingUp ? (
          <Link href="/login" className="font-semibold text-royal underline underline-offset-4 hover:text-navy">
            Already have an account? Sign in
          </Link>
        ) : signupEnabled ? (
          <Link href="/signup" className="font-semibold text-royal underline underline-offset-4 hover:text-navy">
            Create an account
          </Link>
        ) : (
          "Private administrator access"
        )}
      </p>
    </form>
  );
}
