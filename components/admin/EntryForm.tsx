"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import {
  createEntry,
  updateEntry,
  type EntryFormState,
} from "@/app/admin/entries/actions";
import { Button, buttonClasses, Input, Label, Message, Select, Textarea } from "@/components/ui";
import type { EntrySection } from "@/types/database";

type EntryFormProps = {
  mode: "create" | "edit";
  entry?: {
    id: string;
    caption: string;
    section: EntrySection;
    signedImageUrl?: string | null;
  };
};

const initialState: EntryFormState = {};

export function EntryForm({ mode, entry }: EntryFormProps) {
  const action = mode === "create" ? createEntry : updateEntry;
  const [state, formAction, pending] = useActionState(action, initialState);
  const [caption, setCaption] = useState(entry?.caption ?? "");
  const editing = mode === "edit";

  return (
    <form action={formAction} className="space-y-6">
      {entry && <input type="hidden" name="id" value={entry.id} />}

      <div>
        <Label htmlFor="section">Section</Label>
        <Select id="section" name="section" defaultValue={entry?.section ?? "project"} required>
          <option value="project">Projects</option>
          <option value="event">Events</option>
          <option value="certification">Certifications</option>
        </Select>
      </div>

      <div>
        <div className="mb-1.5 flex items-baseline justify-between gap-4">
          <Label htmlFor="caption" className="mb-0">Caption</Label>
          <span aria-live="polite" className="text-xs font-semibold text-[#496789]">{caption.length}/200</span>
        </div>
        <Textarea
          id="caption"
          name="caption"
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
          maxLength={200}
          required
          placeholder="Describe this portfolio entry"
        />
      </div>

      <div>
        <Label htmlFor="photo">{editing ? "Replace photo (optional)" : "Photo"}</Label>
        {editing && entry?.signedImageUrl && (
          <div className="relative mb-4 aspect-[4/3] max-w-sm overflow-hidden rounded-lg border-4 border-white shadow-[3px_5px_12px_rgba(15,47,92,0.22)]">
            <Image src={entry.signedImageUrl} alt={entry.caption} fill className="object-cover" sizes="384px" />
          </div>
        )}
        <Input
          id="photo"
          name="photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required={!editing}
          className="file:mr-3 file:rounded-md file:border-0 file:bg-royal file:px-3 file:py-1 file:font-semibold file:text-white"
        />
        <p className="mt-2 text-sm text-[#496789]">JPG, PNG or WebP. Maximum 5 MB.</p>
      </div>

      {state.message && <Message tone="error">{state.message}</Message>}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link href="/admin" className={buttonClasses("secondary", "md", "w-full sm:w-auto")}>Cancel</Link>
        <Button type="submit" disabled={pending} className="w-full sm:w-auto">
          {pending ? "Saving…" : editing ? "Save changes" : "Add entry"}
        </Button>
      </div>
    </form>
  );
}
