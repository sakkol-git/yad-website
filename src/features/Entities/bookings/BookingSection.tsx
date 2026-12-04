"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { submitBookingInquiryAction } from "@/server/actions/booking.actions";
import { MAX_GUESTS } from "@/server/validators/booking.schema";
import { Button } from "@/shared/components/ui/Button";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormField, FORM_CARD_CLASSES } from "@/shared/components/ui/FormField";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";
import { Kicker, Statement } from "@/shared/components/editorial";
import { Honeypot } from "@/shared/components/ui/Honeypot";
import { cn } from "@/shared/lib/utils";

export function BookingSection() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const confirmation = useRef<HTMLParagraphElement>(null);

  // The confirmation is much shorter than the form it replaces, which would leave a phone
  // scrolled past it. Bring it into view and move focus to it.
  useEffect(() => {
    if (!sent) return;
    confirmation.current?.focus({ preventScroll: true });
    confirmation.current?.scrollIntoView({ block: "center" });
  }, [sent]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Not `action={...}`: that would clear the fields when the request fails.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "");
    setError(null);

    startTransition(async () => {
      const result = await submitBookingInquiryAction({
        guest_name: `${text("firstName")} ${text("lastName")}`.trim(),
        email: text("email"),
        phone: text("phone"),
        check_in: text("check_in"),
        check_out: text("check_out"),
        guests_count: Number(text("guests_count")),
        special_request: text("special_request"),
        website: text("website"),
      });
      if (result.success) setSent(true);
      else setError(result.error ?? "We couldn't send your request.");
    });
  };

  return (
    <section
      id="booking-section"
      aria-labelledby="booking-title"
      className="mx-auto w-full max-w-3xl px-margin-mobile py-24 md:px-margin-desktop"
    >
      <Kicker>Homestay</Kicker>
      <Statement id="booking-title" className="mb-4 text-primary">
        Request a homestay
      </Statement>
      <p className="mb-10 text-on-surface-variant">
        Send your preferred dates and guest details. Our team will check availability and reply by
        email.
      </p>

      {sent ? (
        <p
          ref={confirmation}
          role="status"
          tabIndex={-1}
          className="rounded-md border border-outline-variant/50 bg-surface p-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          Thank you. We received your request and will email you.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className={cn(FORM_CARD_CLASSES, "grid grid-cols-1 gap-5 sm:grid-cols-2")}
        >
          <Honeypot />
          <FormField label="Check-in date" htmlFor="booking-check_in">
            <FormInput
              name="check_in"
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </FormField>
          <FormField label="Check-out date" htmlFor="booking-check_out">
            <FormInput name="check_out" type="date" required min={checkIn || undefined} />
          </FormField>
          <FormField label="First name" htmlFor="booking-firstName">
            <FormInput name="firstName" autoComplete="given-name" required maxLength={100} />
          </FormField>
          <FormField label="Last name" htmlFor="booking-lastName">
            <FormInput name="lastName" autoComplete="family-name" required maxLength={90} />
          </FormField>
          <FormField label="Email address" htmlFor="booking-email">
            <FormInput name="email" type="email" autoComplete="email" required />
          </FormField>
          <FormField label="Phone" htmlFor="booking-phone">
            <FormInput name="phone" type="tel" autoComplete="tel" required minLength={5} />
          </FormField>
          <FormField label="Guests" htmlFor="booking-guests_count" className="sm:col-span-2">
            <FormSelect name="guests_count" defaultValue="1">
              {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </FormSelect>
          </FormField>
          <FormField
            label="Dietary needs or other requests"
            htmlFor="booking-special_request"
            optional
            className="sm:col-span-2"
          >
            <FormTextarea name="special_request" rows={3} maxLength={2000} />
          </FormField>
          {error && (
            <p role="alert" className="text-error sm:col-span-2">
              {error}
            </p>
          )}
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" className="mt-2 w-full" disabled={isPending}>
              {isPending ? "Sending..." : "Send request"}
            </Button>
          </div>
        </form>
      )}
    </section>
  );
}
