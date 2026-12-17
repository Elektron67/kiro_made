-- Private portfolio image bucket with strict per-user folder ownership.
-- REVIEW ONLY: do not apply until Jerome approves this migration.

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'portfolio-images',
  'portfolio-images',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Users can read own portfolio images"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'portfolio-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users can upload own portfolio images"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'portfolio-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users can update own portfolio images"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'portfolio-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
)
with check (
  bucket_id = 'portfolio-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users can delete own portfolio images"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'portfolio-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);
