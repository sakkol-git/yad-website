"use client";

import { useState, useTransition } from "react";
import { submitBookingInquiryAction } from "@/server/actions/booking.actions";
import { MAX_GUESTS } from "@/server/validators/booking.schema";
import { Button } from "@/shared/components/ui/Button";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormLabel } from "@/shared/components/ui/FormLabel";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";
import { Honeypot } from "@/shared/components/ui/Honeypot";

/**
 * Homestay request form. No payment details are collected here: staff confirm
 * availability and price, then email a payment link.
 */
export function BookingSection() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [checkIn, setCheckIn] = useState("");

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
      <h2 id="booking-title" className="mb-4 font-headline-lg text-4xl text-primary">
        Request a homestay
      </h2>
      <p className="mb-10 text-on-surface-variant">
        Send your preferred dates. The team confirms availability and the price before you decide
        whether to book. You pay nothing now.
      </p>

      {sent ? (
        <p role="status" className="rounded-md border border-outline-variant/50 p-8">
          Thank you. We received your request and will email you.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Honeypot />
          <label>
            <FormLabel>Check-in date</FormLabel>
            <FormInput
              name="check_in"
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </label>
          <label>
            <FormLabel>Check-out date</FormLabel>
            <FormInput name="check_out" type="date" required min={checkIn || undefined} />
          </label>
          <label>
            <FormLabel>First name</FormLabel>
            <FormInput name="firstName" autoComplete="given-name" required maxLength={100} />
          </label>
          <label>
            <FormLabel>Last name</FormLabel>
            <FormInput name="lastName" autoComplete="family-name" required maxLength={90} />
          </label>
          <label>
            <FormLabel>Email address</FormLabel>
            <FormInput name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            <FormLabel>Phone</FormLabel>
            <FormInput name="phone" type="tel" autoComplete="tel" required minLength={5} />
          </label>
          <label className="sm:col-span-2">
            <FormLabel>Guests</FormLabel>
            <FormSelect name="guests_count" defaultValue="1">
              {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </FormSelect>
          </label>
          <label className="sm:col-span-2">
            <FormLabel>Dietary needs or other requests</FormLabel>
            <FormTextarea name="special_request" rows={3} maxLength={2000} />
          </label>
          {error && (
            <p role="alert" className="text-error sm:col-span-2">
              {error}
            </p>
          )}
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" disabled={isPending}>
              {isPending ? "Sending..." : "Send request"}
            </Button>
          </div>
        </form>
      )}
    </section>
  );
}
