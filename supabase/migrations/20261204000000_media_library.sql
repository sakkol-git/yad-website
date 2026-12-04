-- Media library: every processed image in the public `media` bucket gets a named, typed record.
-- Records (members, rooms, donors, partners, events, programs) keep storing plain image links;
-- usage is worked out from those links, so it can never drift from what pages show.
-- Safe to run again.

CREATE TABLE IF NOT EXISTS public.media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  -- Path inside the `media` bucket, e.g. "partner/<uuid>.webp". The public link is derived from it.
  path text NOT NULL UNIQUE CHECK (path ~ '^[a-z]+/[0-9a-f-]{36}\.webp$'),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 120),
  category text NOT NULL,
  width integer CHECK (width IS NULL OR width > 0),
  height integer CHECK (height IS NULL OR height > 0),
  bytes bigint CHECK (bytes IS NULL OR bytes >= 0),
  uploaded_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Image types. Keep in step with MEDIA_CATEGORIES in src/shared/constants/media.ts.
ALTER TABLE public.media_assets DROP CONSTRAINT IF EXISTS media_assets_category_check;
ALTER TABLE public.media_assets ADD CONSTRAINT media_assets_category_check CHECK (category IN (
  'program-dytp', 'program-digital-literacy', 'program-community-education',
  'program-porridge-nutrition', 'center-ponlok-tompeang', 'center-ylc-7ng',
  'member', 'donor', 'partner', 'event', 'program', 'room', 'general'
));

CREATE INDEX IF NOT EXISTS media_assets_category_created_idx
  ON public.media_assets (category, created_at DESC);
CREATE INDEX IF NOT EXISTS media_assets_created_idx ON public.media_assets (created_at DESC);

ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.media_assets FROM PUBLIC, anon;
GRANT SELECT ON public.media_assets TO authenticated;
GRANT ALL ON public.media_assets TO service_role;

-- Staff read the library; managers don't see donor portraits or room photos (admin-only areas).
-- No write policies: the server writes after its own role checks.
DROP POLICY IF EXISTS "Staff read media assets" ON public.media_assets;
CREATE POLICY "Staff read media assets" ON public.media_assets
  FOR SELECT TO authenticated
  USING (
    public.get_user_role(auth.uid()) = 'admin'
    OR (public.get_user_role(auth.uid()) = 'manager' AND category NOT IN ('donor', 'room'))
  );

-- Every place a record shows one of our stored images. Service role only.
CREATE OR REPLACE FUNCTION public.media_usage(asset_paths text[] DEFAULT NULL)
RETURNS TABLE (path text, area text, record_id text, record_name text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  WITH refs(area, record_id, record_name, url) AS (
    SELECT 'member', m.id::text, btrim(concat_ws(' ', m.first_name, m.last_name)), m.avatar_url
      FROM members m
    UNION ALL
    SELECT 'member', m.id::text, btrim(concat_ws(' ', m.first_name, m.last_name)), p.value->>'url'
      FROM members m
      CROSS JOIN LATERAL jsonb_array_elements(
        CASE WHEN jsonb_typeof(m.photos) = 'array' THEN m.photos ELSE '[]'::jsonb END) p
    UNION ALL
    SELECT 'room', r.id::text, r.name, p.value->>'url'
      FROM rooms r
      CROSS JOIN LATERAL jsonb_array_elements(
        CASE WHEN jsonb_typeof(r.photos) = 'array' THEN r.photos ELSE '[]'::jsonb END) p
    UNION ALL
    SELECT 'donor', d.id::text, d.name, d.avatar_url FROM donors d
    UNION ALL
    SELECT 'partner', pa.id::text, pa.name, pa.logo_url FROM partners pa
    UNION ALL
    SELECT 'event', e.id::text, e.name, e.image_url FROM events e
    UNION ALL
    SELECT 'program', g.id::text, g.title, g.image_url FROM programs g
  ), found AS (
    SELECT DISTINCT
      substring(url FROM '/storage/v1/object/public/media/([a-z]+/[0-9a-f-]{36}\.webp)$') AS path,
      area, record_id, record_name
    FROM refs
    WHERE url LIKE '%/storage/v1/object/public/media/%'
  )
  SELECT path, area, record_id, record_name FROM found
  WHERE path IS NOT NULL AND (asset_paths IS NULL OR path = ANY (asset_paths))
  ORDER BY path, area, record_name;
$$;
REVOKE ALL ON FUNCTION public.media_usage(text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.media_usage(text[]) TO service_role;

-- Points every record that shows an image at its replacement and updates the library record,
-- in one transaction. Returns the old path, for the caller to delete. Service role only.
CREATE OR REPLACE FUNCTION public.replace_media_file(
  asset_id uuid, new_path text, new_width integer, new_height integer, new_bytes bigint
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  old_path text;
  pattern text;
  dims jsonb := jsonb_strip_nulls(jsonb_build_object('width', new_width, 'height', new_height));
BEGIN
  SELECT a.path INTO old_path FROM media_assets a WHERE a.id = asset_id FOR UPDATE;
  IF old_path IS NULL THEN
    RAISE EXCEPTION 'media asset not found' USING ERRCODE = 'P0002';
  END IF;
  IF new_path !~ '^[a-z]+/[0-9a-f-]{36}\.webp$' THEN
    RAISE EXCEPTION 'invalid media path' USING ERRCODE = '22023';
  END IF;
  pattern := '%/storage/v1/object/public/media/' || old_path;

  UPDATE members SET avatar_url = left(avatar_url, length(avatar_url) - length(old_path)) || new_path
    WHERE avatar_url LIKE pattern;
  UPDATE donors SET avatar_url = left(avatar_url, length(avatar_url) - length(old_path)) || new_path
    WHERE avatar_url LIKE pattern;
  UPDATE partners SET logo_url = left(logo_url, length(logo_url) - length(old_path)) || new_path
    WHERE logo_url LIKE pattern;
  UPDATE events SET image_url = left(image_url, length(image_url) - length(old_path)) || new_path
    WHERE image_url LIKE pattern;
  UPDATE programs SET image_url = left(image_url, length(image_url) - length(old_path)) || new_path
    WHERE image_url LIKE pattern;

  UPDATE members SET photos = (
    SELECT coalesce(jsonb_agg(
      CASE WHEN x.e->>'url' LIKE pattern
        THEN x.e || jsonb_build_object('url',
          left(x.e->>'url', length(x.e->>'url') - length(old_path)) || new_path) || dims
        ELSE x.e END ORDER BY x.ord), '[]'::jsonb)
    FROM jsonb_array_elements(photos) WITH ORDINALITY AS x(e, ord))
  WHERE jsonb_typeof(photos) = 'array'
    AND EXISTS (SELECT 1 FROM jsonb_array_elements(photos) p WHERE p->>'url' LIKE pattern);

  UPDATE rooms SET photos = (
    SELECT coalesce(jsonb_agg(
      CASE WHEN x.e->>'url' LIKE pattern
        THEN x.e || jsonb_build_object('url',
          left(x.e->>'url', length(x.e->>'url') - length(old_path)) || new_path) || dims
        ELSE x.e END ORDER BY x.ord), '[]'::jsonb)
    FROM jsonb_array_elements(photos) WITH ORDINALITY AS x(e, ord))
  WHERE jsonb_typeof(photos) = 'array'
    AND EXISTS (SELECT 1 FROM jsonb_array_elements(photos) p WHERE p->>'url' LIKE pattern);

  UPDATE media_assets
    SET path = new_path, width = new_width, height = new_height, bytes = new_bytes,
        updated_at = now()
    WHERE id = asset_id;
  RETURN old_path;
END;
$$;
REVOKE ALL ON FUNCTION public.replace_media_file(uuid, text, integer, integer, bigint)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.replace_media_file(uuid, text, integer, integer, bigint)
  TO service_role;

-- Removes a library record only if no record shows the image; returns its path so the caller
-- can delete the file. Raises 'media in use' otherwise. Service role only.
CREATE OR REPLACE FUNCTION public.delete_media_asset(asset_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  old_path text;
BEGIN
  SELECT a.path INTO old_path FROM media_assets a WHERE a.id = asset_id FOR UPDATE;
  IF old_path IS NULL THEN
    RAISE EXCEPTION 'media asset not found' USING ERRCODE = 'P0002';
  END IF;
  IF EXISTS (SELECT 1 FROM media_usage(ARRAY[old_path])) THEN
    RAISE EXCEPTION 'media in use' USING ERRCODE = 'P0001';
  END IF;
  DELETE FROM media_assets WHERE id = asset_id;
  RETURN old_path;
END;
$$;
REVOKE ALL ON FUNCTION public.delete_media_asset(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.delete_media_asset(uuid) TO service_role;

-- Stored images with no library record that no record shows, for the daily clean-up job.
-- Images in use are never listed. Service role only.
CREATE OR REPLACE FUNCTION public.orphan_media(min_age interval DEFAULT interval '24 hours')
RETURNS SETOF text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT o.name FROM storage.objects o
  WHERE o.bucket_id = 'media'
    AND o.created_at < now() - min_age
    AND NOT EXISTS (SELECT 1 FROM media_assets a WHERE a.path = o.name)
    AND NOT EXISTS (SELECT 1 FROM media_usage(ARRAY[o.name]))
  ORDER BY o.created_at
  LIMIT 1000;
$$;
REVOKE ALL ON FUNCTION public.orphan_media(interval) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.orphan_media(interval) TO service_role;

-- Register every image already stored, so nothing becomes an orphan. Each is named after the
-- first record that shows it, or after its type.
INSERT INTO public.media_assets (path, name, category, bytes, created_at, updated_at)
SELECT
  o.name,
  left(coalesce(
    (SELECT nullif(btrim(u.record_name), '') FROM public.media_usage(ARRAY[o.name]) u LIMIT 1),
    CASE split_part(o.name, '/', 1)
      WHEN 'member' THEN 'Member photo'
      WHEN 'donor' THEN 'Donor portrait'
      WHEN 'partner' THEN 'Partner logo'
      WHEN 'event' THEN 'Event image'
      WHEN 'program' THEN 'Program record image'
      WHEN 'room' THEN 'Room photo'
      ELSE 'Image'
    END), 120),
  CASE WHEN split_part(o.name, '/', 1) IN ('member', 'donor', 'partner', 'event', 'program', 'room')
    THEN split_part(o.name, '/', 1) ELSE 'general' END,
  nullif(o.metadata->>'size', '')::bigint,
  coalesce(o.created_at, now()),
  coalesce(o.created_at, now())
FROM storage.objects o
WHERE o.bucket_id = 'media' AND o.name ~ '^[a-z]+/[0-9a-f-]{36}\.webp$'
ON CONFLICT (path) DO NOTHING;
