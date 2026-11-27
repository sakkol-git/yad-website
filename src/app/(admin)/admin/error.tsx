"use client";

import { Button } from "@/shared/components/ui/Button";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <section aria-labelledby="staff-load-error" className="mx-auto max-w-prose p-gutter">
      <h1 id="staff-load-error" className="text-headline-md">This staff page could not be loaded</h1>
      <p className="my-4">Try loading the page again, or choose another section from the menu.</p>
      <Button onClick={reset}>Try again</Button>
    </section>
  );
}
