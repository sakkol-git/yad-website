"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CalmHeading } from "@/shared/components/editorial";
import { Button } from "@/shared/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const isPublicPage = !/^\/(admin|portal)(\/|$)/.test(pathname ?? "");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      className={`${isPublicPage ? "public-site" : ""} min-h-screen bg-background flex flex-col items-center justify-center px-4 py-24 sm:px-6`}
    >
      <div className="w-full max-w-xl rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-10">
        <CalmHeading
          kicker="Page error"
          title="Something Went Wrong"
          intro="Something didn't work as expected. Our team has been notified. Please try again."
        />
        <Button onClick={() => reset()} variant="default" size="lg" className="mt-8 w-full">
          <span className="material-symbols-outlined text-base mr-2" aria-hidden="true">
            refresh
          </span>
          Try Again
        </Button>
      </div>
    </main>
  );
}
