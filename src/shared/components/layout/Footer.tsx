import Link from "next/link";
import Image from "next/image";
import { FOOTER_LINKS } from "@/shared/constants/navigation";
import { COPYRIGHT_TEXT, SITE_TAGLINE, REGISTERED_TEXT } from "@/shared/constants/site";
import { Facebook, Send, Mail, Phone, MapPin } from "lucide-react";
import { KramaBand } from "@/shared/components/editorial";

import { NewsletterSignup } from "@/shared/components/ui/NewsletterSignup";

interface FooterProps {
  variant?: "full" | "minimal" | "rich";
}

export default function Footer({ variant = "full" }: FooterProps) {
  if (variant === "minimal") {
    return (
      <footer className="w-full py-8 text-center bg-background text-on-surface-variant font-body-md text-sm border-t border-outline-variant/30">
        <p>{COPYRIGHT_TEXT}</p>
        <div className="flex justify-center gap-6 mt-4">
          <Link
            href="/privacy"
            className="hover:text-primary hover:underline underline-offset-4 transition-colors duration-150"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:text-primary hover:underline underline-offset-4 transition-colors duration-150"
          >
            Terms
          </Link>
          <Link
            href="/contact"
            className="hover:text-primary hover:underline underline-offset-4 transition-colors duration-150"
          >
            Contact
          </Link>
        </div>
      </footer>
    );
  }

  const explore = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Our Impact", href: "/impact" },
  ];
  const involved = [
    { label: "Our Services", href: "/services" },
    { label: "Events", href: "/event" },
    { label: "Partners", href: "/partner" },
    { label: "Volunteer", href: "/get-involved" },
  ];
  const columnHeading = "mb-6 text-xs font-bold uppercase tracking-[0.2em] text-secondary-fixed";
  const footerLink =
    "inline-flex min-h-10 items-center text-sm font-medium text-on-primary/85 underline-offset-4 transition-colors hover:text-on-primary hover:underline";

  return (
    <footer className="relative mt-auto">
      {/* Newsletter on the page's cream, then the forest block */}
      <div
        id="footer-newsletter"
        className="container mx-auto max-w-container-max px-4 pb-20 pt-24 sm:px-6 lg:px-8"
      >
        <NewsletterSignup />
      </div>

      <div className="relative overflow-hidden bg-primary text-on-primary">
        <KramaBand tone="saffron" />
        {/* Soft light in the corner, echoing the page backgrounds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-secondary-fixed/10 blur-3xl"
        />

        <div className="container relative mx-auto max-w-container-max px-4 pb-10 pt-16 sm:px-6 lg:px-8 lg:pt-20">
          <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand */}
            <div className="flex flex-col items-start gap-7 lg:col-span-4 lg:pr-12">
              <Link
                href="/"
                className="group flex w-fit items-center gap-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed focus-visible:ring-offset-4 focus-visible:ring-offset-primary"
              >
                <span className="flex size-14 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 motion-safe:group-hover:-rotate-6">
                  <Image
                    src="/assets/images/yad_logo.png"
                    alt="YAD Logo"
                    width={40}
                    height={40}
                    className="size-10 object-contain"
                  />
                </span>
                <span className="text-3xl font-extrabold uppercase tracking-widest">YAD</span>
              </Link>
              <p className="text-lg leading-snug text-on-primary/90">{SITE_TAGLINE}</p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/profile.php?id=61571829685466"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YAD on Facebook (opens in a new tab)"
                  className="flex size-11 items-center justify-center rounded-full bg-white/10 text-on-primary transition-colors duration-200 hover:bg-secondary-fixed hover:text-on-secondary-fixed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed"
                >
                  <Facebook aria-hidden="true" className="size-5" />
                </a>
                <a
                  href="https://t.me/Youthadvancementfordevelopment"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YAD on Telegram (opens in a new tab)"
                  className="flex size-11 items-center justify-center rounded-full bg-white/10 text-on-primary transition-colors duration-200 hover:bg-secondary-fixed hover:text-on-secondary-fixed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed"
                >
                  <Send aria-hidden="true" className="size-5" />
                </a>
              </div>
            </div>

            {/* Explore */}
            <nav aria-labelledby="footer-explore" className="lg:col-span-2">
              <h2 id="footer-explore" className={columnHeading}>
                Explore
              </h2>
              <ul className="flex flex-col gap-1">
                {explore.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={footerLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Get involved */}
            <nav aria-labelledby="footer-involved" className="lg:col-span-2">
              <h2 id="footer-involved" className={columnHeading}>
                Get Involved
              </h2>
              <ul className="flex flex-col gap-1">
                {involved.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={footerLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact, as a taped paper note */}
            <div className="lg:col-span-4">
              <h2 className={columnHeading}>Contact Us</h2>
              <div className="relative rounded-md bg-cream p-6 text-on-surface shadow-[0_18px_40px_-18px_rgb(0_0_0/0.5)] md:-rotate-1">
                <span
                  aria-hidden="true"
                  className="krama absolute -top-3 left-8 h-6 w-20 rotate-2 opacity-90"
                />
                <ul className="flex flex-col gap-4">
                  <li>
                    <a
                      href="https://maps.app.goo.gl/5AhtYGNDRfVjH8cY8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                      <span className="text-sm leading-relaxed">
                        #30, St. 261, Boeng Salang, Tuol Kouk, Phnom Penh
                        <span className="mt-1 block text-xs font-bold uppercase tracking-widest text-secondary-text group-hover:underline">
                          View on Google Maps
                          <span className="sr-only"> (opens in a new tab)</span>
                        </span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+85599332289"
                      className="flex items-center gap-3 rounded-md text-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <Phone aria-hidden="true" className="size-5 shrink-0 text-primary" />
                      (+855) 99 332 289
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:jc.acekh@gmail.com"
                      className="flex items-center gap-3 rounded-md text-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <Mail aria-hidden="true" className="size-5 shrink-0 text-primary" />
                      jc.acekh@gmail.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="flex flex-col items-center justify-between gap-6 border-t border-white/15 pt-8 md:flex-row">
            <div className="flex flex-col items-center gap-1 text-center text-xs text-on-primary/80 md:flex-row md:gap-4 md:text-left">
              <p>{COPYRIGHT_TEXT}</p>
              <span aria-hidden="true" className="hidden md:inline">
                •
              </span>
              <p>{REGISTERED_TEXT}</p>
            </div>
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-xs font-bold uppercase tracking-widest text-on-primary/80 underline-offset-4 hover:text-on-primary hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
