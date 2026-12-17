"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = {
  message?: string;
  status?: "error" | "success";
};

function credentials(formData: FormData) {
  return {
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    password: String(formData.get("password") ?? ""),
  };
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function login(_state: AuthState, formData: FormData): Promise<AuthState> {
  const { email, password } = credentials(formData);
  if (!isEmail(email) || !password) {
    return { status: "error", message: "Invalid email or password" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { status: "error", message: "Invalid email or password" };

  redirect("/admin");
}

export async function signup(_state: AuthState, formData: FormData): Promise<AuthState> {
  // Set ALLOW_PUBLIC_SIGNUP=false to close registration without removing the flow.
  if (process.env.ALLOW_PUBLIC_SIGNUP === "false") {
    return { status: "error", message: "Account creation is not available." };
  }

  const { email, password } = credentials(formData);
  if (!isEmail(email) || password.length < 8) {
    return {
      status: "error",
      message: "Enter a valid email and a password of at least 8 characters.",
    };
  }

  const requestHeaders = await headers();
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ?? requestHeaders.get("origin") ?? "http://localhost:3000";
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${origin}/auth/callback` },
  });

  if (error) {
    // Generic response avoids disclosing whether an address is already registered.
    return { status: "error", message: "Unable to create the account." };
  }

  if (data.session) redirect("/admin");

  return {
    status: "success",
    message: "Check your email to confirm your account, then sign in.",
  };
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
