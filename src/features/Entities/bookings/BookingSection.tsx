import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";

export function BookingSection() {
  return (
    <section id="booking-section" aria-labelledby="booking-title"
      className="mx-auto max-w-container-max px-gutter py-12">
      <h2 id="booking-title" className="text-headline-md text-on-surface">
        Ask about homestay availability
      </h2>
      <p className="my-4 max-w-prose text-on-surface-variant">
        Send your preferred dates and number of guests. The team can confirm availability
        and the price before you decide whether to book.
      </p>
      <Button asChild><Link href="/contact">Contact the homestay team</Link></Button>
    </section>
  );
}
