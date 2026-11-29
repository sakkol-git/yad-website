import Link from "next/link";
import { CalmHeading } from "@/shared/components/editorial";
import { Button } from "@/shared/components/ui/Button";

export default function NotFound() {
  return (
    <main className="public-site flex min-h-screen items-center justify-center bg-background px-4 py-24 sm:px-6">
      <div className="w-full max-w-xl rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-10">
        <CalmHeading
          kicker="404"
          title="Page Not Found"
          intro="This page has moved or doesn't exist yet. Let's get you back on track."
        />
        <Button asChild size="lg" className="mt-8 w-full">
          <Link href="/">
            <span className="material-symbols-outlined" aria-hidden="true">
              home
            </span>
            Return Home
          </Link>
        </Button>
      </div>
    </main>
  );
}
