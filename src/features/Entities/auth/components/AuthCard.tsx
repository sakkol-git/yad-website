import type { ReactNode } from "react";
import Link from "next/link";
import { CalmHeading } from "@/shared/components/editorial";
import { FORM_CARD_CLASSES } from "@/shared/components/ui/FormField";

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
      <div className={FORM_CARD_CLASSES}>
        <CalmHeading kicker={kicker} title={title} intro={intro} className="mb-8" />
        {children}
      </div>
    </div>
  );
}
