-- Contact topics offered by the site that the enum did not allow.
-- Kept in its own migration: new enum values cannot be used in the same transaction.
ALTER TYPE public.inquiry_interest ADD VALUE IF NOT EXISTS 'partnership';
ALTER TYPE public.inquiry_interest ADD VALUE IF NOT EXISTS 'volunteer';
ALTER TYPE public.inquiry_interest ADD VALUE IF NOT EXISTS 'donation';
ALTER TYPE public.inquiry_interest ADD VALUE IF NOT EXISTS 'media';
ALTER TYPE public.inquiry_interest ADD VALUE IF NOT EXISTS 'other';
