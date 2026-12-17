"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient, getCurrentUser } from "@/lib/supabase/server";
import type { EntrySection } from "@/types/database";

export type EntryFormState = { status?: "error"; message?: string };

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const sections = new Set<EntrySection>(["project", "event", "certification"]);
const extensions = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as const;

type ValidImage = { bytes: ArrayBuffer; mime: keyof typeof extensions; extension: string };

function detectedMime(bytes: Uint8Array): keyof typeof extensions | null {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
    bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a
  ) return "image/png";
  if (
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  ) return "image/webp";
  return null;
}

async function validateImage(file: File): Promise<ValidImage | string> {
  if (!file.size) return "Choose a photo.";
  if (file.size > MAX_FILE_SIZE) return "Photo must be 5 MB or smaller.";
  if (!(file.type in extensions)) return "Photo must be a JPG, PNG or WebP file.";

  const bytes = await file.arrayBuffer();
  const mime = detectedMime(new Uint8Array(bytes.slice(0, 16)));
  if (!mime || mime !== file.type) return "The photo content does not match an allowed image type.";

  return { bytes, mime, extension: extensions[mime] };
}

function fields(formData: FormData) {
  const caption = String(formData.get("caption") ?? "").trim();
  const section = String(formData.get("section") ?? "") as EntrySection;

  if (!caption || caption.length > 200) return { error: "Caption must be between 1 and 200 characters." } as const;
  if (!sections.has(section)) return { error: "Choose a valid section." } as const;
  return { caption, section } as const;
}

async function uploadImage(userId: string, file: File) {
  const validated = await validateImage(file);
  if (typeof validated === "string") return { error: validated } as const;

  const path = `${userId}/${crypto.randomUUID()}.${validated.extension}`;
  const supabase = await createClient();
  const { error } = await supabase.storage.from("portfolio-images").upload(path, validated.bytes, {
    contentType: validated.mime,
    cacheControl: "3600",
    upsert: false,
  });

  if (error) return { error: "Photo upload failed. Check that portfolio storage is configured." } as const;
  return { path } as const;
}

export async function createEntry(
  _state: EntryFormState,
  formData: FormData,
): Promise<EntryFormState> {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Your session expired. Sign in again." };

  const parsed = fields(formData);
  if ("error" in parsed) return { status: "error", message: parsed.error };
  const file = formData.get("photo");
  if (!(file instanceof File)) return { status: "error", message: "Choose a photo." };

  const uploaded = await uploadImage(user.id, file);
  if ("error" in uploaded) return { status: "error", message: uploaded.error };

  const supabase = await createClient();
  const { error } = await supabase.from("entries").insert({
    user_id: user.id,
    caption: parsed.caption,
    section: parsed.section,
    image_url: uploaded.path,
  });

  if (error) {
    await supabase.storage.from("portfolio-images").remove([uploaded.path]);
    return { status: "error", message: "The entry could not be saved." };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?message=created");
}

export async function updateEntry(
  _state: EntryFormState,
  formData: FormData,
): Promise<EntryFormState> {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Your session expired. Sign in again." };

  const id = String(formData.get("id") ?? "");
  const parsed = fields(formData);
  if (!id || "error" in parsed) {
    return { status: "error", message: "error" in parsed ? parsed.error : "Invalid entry." };
  }

  const supabase = await createClient();
  const { data: existing } = await supabase
    .from("entries")
    .select("image_url")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!existing) return { status: "error", message: "Entry not found." };

  const file = formData.get("photo");
  let newPath: string | null = null;
  if (file instanceof File && file.size > 0) {
    const uploaded = await uploadImage(user.id, file);
    if ("error" in uploaded) return { status: "error", message: uploaded.error };
    newPath = uploaded.path;
  }

  const { error } = await supabase
    .from("entries")
    .update({
      caption: parsed.caption,
      section: parsed.section,
      ...(newPath ? { image_url: newPath } : {}),
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    if (newPath) await supabase.storage.from("portfolio-images").remove([newPath]);
    return { status: "error", message: "The entry could not be updated." };
  }

  if (newPath) await supabase.storage.from("portfolio-images").remove([existing.image_url]);
  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?message=updated");
}

export async function deleteEntry(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const id = String(formData.get("id") ?? "");
  const supabase = await createClient();
  const { data: existing } = await supabase
    .from("entries")
    .select("image_url")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!existing) redirect("/admin?message=not-found");

  const { error } = await supabase.from("entries").delete().eq("id", id).eq("user_id", user.id);
  if (error) redirect("/admin?message=delete-error");

  await supabase.storage.from("portfolio-images").remove([existing.image_url]);
  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?message=deleted");
}
