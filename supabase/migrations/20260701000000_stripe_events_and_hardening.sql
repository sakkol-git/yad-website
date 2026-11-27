-- Webhook idempotency ledger: one row per successfully processed Stripe event.
CREATE TABLE IF NOT EXISTS public.stripe_webhook_events (
  id text PRIMARY KEY,
  type text NOT NULL,
  processed_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.stripe_webhook_events ENABLE ROW LEVEL SECURITY;
-- No policies: only the service role (which bypasses RLS) may read/write.

-- Public INSERT policies let anyone write directly with the anon key, bypassing
-- server-side validation, rate limiting and amount checks. Donations, bookings,
-- applications and inquiries are created by server actions via the service role.
DROP POLICY IF EXISTS "Public insert access for donations" ON public.donations;
DROP POLICY IF EXISTS "Public insert access for bookings" ON public.bookings;
DROP POLICY IF EXISTS "Public insert access for student_applications" ON public.student_applications;
DROP POLICY IF EXISTS "Public insert access for inquiries" ON public.inquiries;

-- Event sign-ups come from signed-in users via signUpForEventAction: own row, pending only.
DROP POLICY IF EXISTS "Public insert access for event_volunteers" ON public.event_volunteers;
DROP POLICY IF EXISTS "Authenticated users sign themselves up" ON public.event_volunteers;
CREATE POLICY "Authenticated users sign themselves up" ON public.event_volunteers
  FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND status::text = 'pending');
