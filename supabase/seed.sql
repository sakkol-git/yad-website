-- !!! DEV/LOCAL ONLY !!! Creates an admin account. NEVER run against staging or production.
-- Seed script for creating an initial Admin User
-- No default password: see the note beside the password below.
-- You can run this in the Supabase SQL Editor or via `supabase db reset`
-- The website signs staff in with Google only, so this password account cannot sign in there.
-- Grant a Google account access instead: see "Restoring administrator access" in docs/STAFF_ACCESS.md.

-- 1. Insert admin user into auth.users
INSERT INTO auth.users (
  id,
  instance_id,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  role
) VALUES (
  '00000000-0000-0000-0000-000000000000', -- Fixed UUID for easy reference
  '00000000-0000-0000-0000-000000000000',
  'admin@yadcambodia.org',
  -- Set a password first:  SET app.seed_admin_password = '...';
  -- Without it the account gets a random password and must be reset to be used.
  crypt(
    coalesce(nullif(current_setting('app.seed_admin_password', true), ''), gen_random_uuid()::text),
    gen_salt('bf')
  ),
  now(),
  now(),
  now(),
  '{"provider": "email", "providers": ["email"]}',
  '{"first_name": "Admin", "last_name": "User"}',
  FALSE,
  'authenticated'
) ON CONFLICT (id) DO NOTHING;

-- 2. Insert into auth.identities
INSERT INTO auth.identities (
  id,
  provider_id,
  user_id,
  identity_data,
  provider,
  created_at,
  updated_at
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  '00000000-0000-0000-0000-000000000000',
  '00000000-0000-0000-0000-000000000000',
  format('{"sub": "%s", "email": "admin@yadcambodia.org"}', '00000000-0000-0000-0000-000000000000')::jsonb,
  'email',
  now(),
  now()
) ON CONFLICT (id) DO NOTHING;

-- 3. Insert admin role into public.user_roles
INSERT INTO public.user_roles (
  user_id,
  role
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  'admin'
) ON CONFLICT (user_id) DO UPDATE SET role = 'admin';
