-- Direct file uploads from the staff portal. Safe to run again.
--
-- uploads: private landing area. The browser sends files here through one-time
--          signed upload links issued by the server; nobody can read them back.
-- media:   public, processed images only. Only the server (service role) writes.

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'uploads', 'uploads', false, 20971520,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE
  SET public = false,
      file_size_limit = EXCLUDED.file_size_limit,
      allowed_mime_types = EXCLUDED.allowed_mime_types;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('media', 'media', true, 5242880, ARRAY['image/webp'])
ON CONFLICT (id) DO UPDATE
  SET public = true,
      file_size_limit = EXCLUDED.file_size_limit,
      allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public read media" ON storage.objects;
CREATE POLICY "Public read media" ON storage.objects
  FOR SELECT USING (bucket_id = 'media');
-- No insert, update or delete policies: only the service role writes either bucket.

-- Up to 5 photos per member, the first being the profile photo.
ALTER TABLE public.members ADD COLUMN IF NOT EXISTS photos jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.members DROP CONSTRAINT IF EXISTS members_photos_limit;
ALTER TABLE public.members ADD CONSTRAINT members_photos_limit
  CHECK (jsonb_typeof(photos) = 'array' AND jsonb_array_length(photos) <= 5);
-- Existing profile photos become the first photo.
UPDATE public.members
  SET photos = jsonb_build_array(jsonb_build_object('url', avatar_url, 'alt', ''))
  WHERE avatar_url IS NOT NULL AND avatar_url <> '' AND photos = '[]'::jsonb;

-- Up to 6 photos per homestay room.
ALTER TABLE public.rooms ADD COLUMN IF NOT EXISTS photos jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.rooms DROP CONSTRAINT IF EXISTS rooms_photos_limit;
ALTER TABLE public.rooms ADD CONSTRAINT rooms_photos_limit
  CHECK (jsonb_typeof(photos) = 'array' AND jsonb_array_length(photos) <= 6);

-- The public member view gains the photo list (appended, so existing columns keep their place).
CREATE OR REPLACE VIEW public.public_members WITH (security_barrier = true) AS
  SELECT id, first_name, last_name, type, status, slug, role, profile, bio, avatar_url,
         created_at, photos
  FROM public.members
  WHERE status = 'Active';
REVOKE ALL ON public.public_members FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.public_members TO anon, authenticated;

-- Abandoned uploads, for the daily clean-up job. Service role only.
CREATE OR REPLACE FUNCTION public.stale_uploads(min_age interval DEFAULT interval '24 hours')
RETURNS SETOF text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT name FROM storage.objects
  WHERE bucket_id = 'uploads' AND created_at < now() - min_age
  ORDER BY created_at
  LIMIT 1000;
$$;
REVOKE ALL ON FUNCTION public.stale_uploads(interval) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.stale_uploads(interval) TO service_role;
