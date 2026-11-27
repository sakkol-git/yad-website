-- Columns and constraints used by refunds, booking approval and newsletter opt-in.
-- Safe to re-run.

ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS refunded_amount numeric(12,2);
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS refunded_amount numeric(12,2);

-- Newsletter double opt-in and one-click unsubscribe.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'newsletter_subscribers'
      AND column_name = 'confirmed_at'
  ) THEN
    ALTER TABLE public.newsletter_subscribers ADD COLUMN confirmed_at timestamptz;
    -- People who subscribed before double opt-in stay subscribed.
    UPDATE public.newsletter_subscribers SET confirmed_at = subscribed_at;
  END IF;
END $$;
ALTER TABLE public.newsletter_subscribers
  ADD COLUMN IF NOT EXISTS token uuid NOT NULL DEFAULT gen_random_uuid();
CREATE UNIQUE INDEX IF NOT EXISTS idx_newsletter_subscribers_token
  ON public.newsletter_subscribers (token);

-- A stay must end after it starts (existing rows are not re-checked).
ALTER TABLE public.bookings DROP CONSTRAINT IF EXISTS bookings_dates_ordered;
ALTER TABLE public.bookings
  ADD CONSTRAINT bookings_dates_ordered CHECK (check_out > check_in) NOT VALID;

-- One room cannot be held by two overlapping stays, even if approved concurrently.
CREATE EXTENSION IF NOT EXISTS btree_gist;
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'bookings_no_room_overlap') THEN
    RETURN;
  END IF;
  ALTER TABLE public.bookings
    ADD CONSTRAINT bookings_no_room_overlap
    EXCLUDE USING gist (room_id WITH =, daterange(check_in, check_out) WITH &&)
    WHERE (status IN ('Payment Pending', 'Pending Confirmation', 'Reserved',
                      'Confirmed', 'Checked In'));
EXCEPTION
  WHEN exclusion_violation OR data_exception THEN
    RAISE WARNING 'bookings_no_room_overlap NOT created: existing bookings overlap or have reversed dates. Fix them, then re-run this migration.';
END $$;
