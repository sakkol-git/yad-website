import type { ReactNode } from "react";
import Link from "next/link";
import { CalmHeading } from "@/shared/components/editorial";

/** Straight white panel shared by public account and subscription tasks. */
export function AuthCard({
  title,
  intro,
  kicker = "YAD Cambodia",
  children,
}: {
  title: string;
  intro?: ReactNode;
  kicker?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-4 py-12 sm:px-6">
      <Link
        href="/"
        className="mb-8 inline-flex w-fit items-center gap-2 rounded-control text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <span aria-hidden="true" className="material-symbols-outlined">
          arrow_back
        </span>
        YAD Cambodia
      </Link>
      <div className="rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8">
        <CalmHeading kicker={kicker} title={title} intro={intro} className="mb-8" />
        {children}
      </div>
    </div>
  );
}
