import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/shared/components/layout/Footer";

export const metadata: Metadata = {
  title: "Secure Checkout | YAD",
  description: "Make a secure donation to Youth Advancement for Development (YAD) Cambodia.",
};

export default function DonateFlowLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-outline-variant/30 bg-surface">
        <div className="mx-auto flex max-w-container-max flex-wrap items-center justify-between gap-x-4 px-gutter">
          <Link
            href="/"
            prefetch={false}
            className="inline-flex min-h-14 items-center font-bold text-primary"
          >
            YAD Cambodia
          </Link>
          <Link
            href="/donate"
            prefetch={false}
            className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
          >
            Back to donations
          </Link>
        </div>
      </header>
      {children}
      <Footer variant="minimal" />
    </>
  );
}
