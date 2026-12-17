"use client";

import { deleteEntry } from "@/app/admin/entries/actions";
import { Button } from "@/components/ui";

export function DeleteEntryButton({ id, caption }: { id: string; caption: string }) {
  return (
    <form
      action={deleteEntry}
      onSubmit={(event) => {
        if (!window.confirm(`Delete “${caption}”? The photo will also be removed.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <Button type="submit" variant="danger" size="sm">Delete</Button>
    </form>
  );
}
