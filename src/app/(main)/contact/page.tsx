import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { CalmHeading } from "@/shared/components/editorial";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with YAD Cambodia. Reach out for partnerships, inquiries, or more information about our NGO programs in Phnom Penh.",
  openGraph: {
    title: "Contact Us | YAD Cambodia",
    description:
      "Get in touch with YAD Cambodia. Reach out for partnerships, inquiries, or more information about our NGO programs in Phnom Penh.",
    url: "https://yadkh.org/contact",
  },
};

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "Contact Us", url: "https://yadkh.org/contact" },
  ];

  return (
    <main className="flex-grow pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop bg-background">
      <BreadcrumbSchema items={breadcrumbs} />

      <div className="max-w-container-max mx-auto">
        <CalmHeading
          className="mb-12 max-w-3xl"
          kicker="Reach Out"
          title="Get in Touch."
          intro="We are always looking for new partners, volunteers, and supporters who share our vision of empowering Cambodian youth. Reach out to us using the form below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Contact Information */}
          <div className="flex flex-col gap-8">
            <div className="rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8">
              <h2 className="text-2xl font-normal text-primary tracking-tight mb-8">Our Office</h2>

              <div className="flex flex-col gap-8">
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-primary mt-1 text-xl"
                  >
                    location_on
                  </span>
                  <div>
                    <h3 className="kicker-label text-on-surface mb-2">Headquarters</h3>
                    <p className="text-sm font-normal text-on-surface-variant leading-relaxed">
                      #30, St. 261, Boeng Salang
                      <br />
                      Tuol Kouk, Phnom Penh
                      <br />
                      Cambodia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-primary mt-1 text-xl"
                  >
                    mail
                  </span>
                  <div>
                    <h3 className="kicker-label text-on-surface mb-2">Email</h3>
                    <a
                      href="mailto:jc.acekh@gmail.com"
                      className="inline-flex min-h-11 items-center text-sm font-normal text-primary hover:underline"
                    >
                      jc.acekh@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-primary mt-1 text-xl"
                  >
                    phone
                  </span>
                  <div>
                    <h3 className="kicker-label text-on-surface mb-2">Phone</h3>
                    <a
                      href="tel:+85599332289"
                      className="inline-flex min-h-11 items-center text-sm font-normal text-primary hover:underline"
                    >
                      +855 99 332 289
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8">
              <h2 className="text-xl font-normal text-on-surface tracking-tight mb-6">
                Business Hours
              </h2>
              <div className="flex flex-wrap justify-between gap-3 text-sm font-normal text-on-surface-variant mb-3 border-b border-outline-variant/30 pb-3">
                <span>Monday - Friday</span>
                <span>8:00 AM - 5:00 PM (ICT)</span>
              </div>
              <div className="flex flex-wrap justify-between gap-3 text-sm font-normal text-on-surface-variant">
                <span>Saturday - Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8">
            <h2 className="text-2xl font-normal text-on-surface tracking-tight mb-8">
              Send a message
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
      <PublicPhotoSection collection="contact" />
    </main>
  );
}
