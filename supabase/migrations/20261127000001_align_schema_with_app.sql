-- Adds the tables and columns the application writes to. Safe to re-run.

-- Student applications (apply form + admin review)
CREATE TABLE IF NOT EXISTS public.student_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  education_level text NOT NULL,
  essay text NOT NULL,
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'reviewed', 'accepted', 'rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.student_applications ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.programs
  ADD COLUMN IF NOT EXISTS beneficiaries_count integer NOT NULL DEFAULT 0
    CHECK (beneficiaries_count >= 0),
  ADD COLUMN IF NOT EXISTS image_url text;

ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS email text,
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS guests_count integer CHECK (guests_count > 0),
  ADD COLUMN IF NOT EXISTS room_preference text,
  ADD COLUMN IF NOT EXISTS special_request text,
  ADD COLUMN IF NOT EXISTS reference_id text;

-- Member email is optional; "" collided with the unique constraint.
ALTER TABLE public.members ALTER COLUMN email DROP NOT NULL;
UPDATE public.members SET email = NULL WHERE email = '';

-- Indexes previously kept in the loose rls-policies-and-indexes.sql script.
CREATE INDEX IF NOT EXISTS idx_donations_status ON public.donations (status);
CREATE INDEX IF NOT EXISTS idx_donations_created_at ON public.donations (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings (status);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON public.bookings (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_room_id ON public.bookings (room_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.inquiries (status);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON public.inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_student_applications_status ON public.student_applications (status);
CREATE INDEX IF NOT EXISTS idx_student_applications_created_at
  ON public.student_applications (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_annual_reports_year ON public.annual_reports (year DESC);
CREATE INDEX IF NOT EXISTS idx_event_volunteers_event_id ON public.event_volunteers (event_id);
