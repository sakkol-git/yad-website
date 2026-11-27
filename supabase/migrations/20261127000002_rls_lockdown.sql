-- Closes anonymous access to personal data and anonymous/over-broad writes.
-- Safe to re-run. Policy names from the retired loose RLS script are dropped too.

-- 1. SECURITY DEFINER functions must not resolve names through a caller's search_path.
ALTER FUNCTION public.get_user_role(uuid) SET search_path = public, pg_temp;
ALTER FUNCTION public.handle_new_user() SET search_path = public, pg_temp;

-- 2. Personal data: base tables are staff-only; the public site reads safe views.
DROP POLICY IF EXISTS "Public read members" ON public.members;
DROP POLICY IF EXISTS "Public read access for members" ON public.members;
DROP POLICY IF EXISTS "Public read partners" ON public.partners;
DROP POLICY IF EXISTS "Public read access for partners" ON public.partners;
DROP POLICY IF EXISTS "Authenticated read partners" ON public.partners;
DROP POLICY IF EXISTS "Allow public read access to public donors" ON public.donors;

DROP POLICY IF EXISTS "Staff read members" ON public.members;
CREATE POLICY "Staff read members" ON public.members
  FOR SELECT TO authenticated
  USING (public.get_user_role(auth.uid()) IN ('admin', 'manager'));

DROP POLICY IF EXISTS "Staff read donors" ON public.donors;
CREATE POLICY "Staff read donors" ON public.donors
  FOR SELECT TO authenticated
  USING (public.get_user_role(auth.uid()) IN ('admin', 'manager'));

-- These views intentionally run with their owner's rights (security_invoker off):
-- they are the only public window onto the tables, limited to safe columns and rows.
CREATE OR REPLACE VIEW public.public_members WITH (security_barrier = true) AS
  SELECT id, first_name, last_name, type, status, slug, role, profile, bio, avatar_url, created_at
  FROM public.members
  WHERE status = 'Active';

CREATE OR REPLACE VIEW public.public_partners WITH (security_barrier = true) AS
  SELECT id, name, logo_url, icon, category, website_url, featured, partnership_type, created_at
  FROM public.partners;

CREATE OR REPLACE VIEW public.public_donors WITH (security_barrier = true) AS
  SELECT id, name, amount, donation_date, description, avatar_url, country, is_public, status,
         created_at
  FROM public.donors
  WHERE is_public = true AND status = 'Active';

-- Simple views are writable and would bypass RLS: grant SELECT and nothing else.
REVOKE ALL ON public.public_members, public.public_partners, public.public_donors
  FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.public_members, public.public_partners, public.public_donors
  TO anon, authenticated;

-- 3. Forms are written by server actions (service role); no direct inserts.
DROP POLICY IF EXISTS "Anyone can insert inquiries" ON public.inquiries;
DROP POLICY IF EXISTS "Public insert access for inquiries" ON public.inquiries;
DROP POLICY IF EXISTS "Public insert access for donations" ON public.donations;
DROP POLICY IF EXISTS "Public insert access for bookings" ON public.bookings;
DROP POLICY IF EXISTS "Public insert access for student_applications" ON public.student_applications;

DROP POLICY IF EXISTS "Staff read student applications" ON public.student_applications;
CREATE POLICY "Staff read student applications" ON public.student_applications
  FOR SELECT TO authenticated
  USING (public.get_user_role(auth.uid()) IN ('admin', 'manager'));

-- 4. Volunteers may only sign themselves up, as 'Pending'.
DROP POLICY IF EXISTS "Public insert access for event_volunteers" ON public.event_volunteers;
DROP POLICY IF EXISTS "Users insert own volunteer records" ON public.event_volunteers;
DROP POLICY IF EXISTS "Authenticated users sign themselves up" ON public.event_volunteers;
CREATE POLICY "Authenticated users sign themselves up" ON public.event_volunteers
  FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND status = 'Pending');

-- 5. Staff actions can be recorded in the audit log, only under their own id.
DROP POLICY IF EXISTS "Staff write audit logs" ON public.audit_logs;
CREATE POLICY "Staff write audit logs" ON public.audit_logs
  FOR INSERT TO authenticated
  WITH CHECK (
    user_id = auth.uid() AND public.get_user_role(auth.uid()) IN ('admin', 'manager')
  );
