import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { Button } from "@/shared/components/ui/Button";
import Link from "next/link";
import { CalmHeading } from "@/shared/components/editorial";

export const metadata: Metadata = {
  title: "Volunteer With Us | YAD Programs",
  description:
    "Volunteer with Youth Advancement for Development (YAD) in Cambodia. Teach, build, and explore while staying at our central Phnom Penh homestay.",
};

export default function VolunteerPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "Get Involved", url: "https://yadkh.org/get-involved" },
    { name: "Volunteer", url: "https://yadkh.org/get-involved/volunteer" },
  ];

  return (
    <main className="pt-32 pb-section-gap max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      <BreadcrumbSchema items={breadcrumbs} />

      <CalmHeading
        className="mb-12 max-w-3xl"
        kicker="Get Involved"
        title="Volunteer With Us"
        intro="Join us for a life-changing experience in Cambodia. Whether you have two weeks or two months, your time volunteering directly supports our youth empowerment programs."
      />
      <div className="-mt-4 mb-12 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button asChild>
          <Link href="/get-involved#involvement-form">Send your volunteer interest</Link>
        </Button>
        <Link
          href="/services"
          className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
        >
          See homestay rooms and rates
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
        <div className="lg:col-span-2 rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8">
          <h2 className="font-headline-md text-headline-md text-primary mb-4">What You Will Do</h2>
          <ul className="list-disc pl-5 mb-8 space-y-2 text-on-surface-variant">
            <li>Learn about the YAD programs and visit our community schools</li>
            <li>Work on construction and painting projects to improve facilities</li>
            <li>Teach courses on health, hygiene, and English</li>
            <li>Volunteer with community events</li>
            <li>Take a Khmer cooking class with our DYTP students</li>
            <li>Participate in community exercise classes at the Riverside</li>
          </ul>

          <h2 className="font-headline-md text-headline-md text-primary mb-4">
            Cultural Excursions
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-4">
            During your time with us, we plan several excursions to must-see sights around Cambodia.
            In Phnom Penh, participants have the option to visit the breathtaking Royal Palace, the
            National Museum, and important historical sites like the Choeung Ek Killing Field and
            S-21 Toul Sleng Museum. We will introduce you to local cuisine and market shopping.
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant mb-8">
            Cambodia prides itself on its temples, and we are happy to share our spectacular history
            during visits to Wat Phnom and Angkor Wat in Siem Reap. You&apos;ll have the option to
            experience a rural Khmer village homestay to immerse yourself in the culture!
          </p>
        </div>

        <div>
          <div className="rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8">
            <h2 className="text-xl font-semibold text-primary mb-4 flex items-start gap-2 [&_.material-symbols-outlined]:shrink-0">
              <span aria-hidden="true" className="material-symbols-outlined">
                night_shelter
              </span>
              Accommodation Details
            </h2>
            <ul className="list-disc pl-5 mb-6 space-y-2 text-on-surface-variant text-sm">
              <li>Air-conditioning or fan options</li>
              <li>Mattress, pillow, clean sheets provided</li>
              <li>Storage units for belongings</li>
              <li>Access to Tuk-Tuk transportation</li>
              <li>Great location in the middle of Phnom Penh</li>
              <li>Local staff and volunteers to assist you</li>
            </ul>

            <h3 className="font-label-bold text-label-bold text-on-surface mb-2 border-b pb-1">
              Nightly Cost
            </h3>
            <div className="text-sm text-on-surface-variant mb-4 space-y-1">
              <div className="flex justify-between">
                <span>Single Room:</span> <span>$7–$9</span>
              </div>
              <div className="flex justify-between">
                <span>Double Room:</span> <span>$10–$12</span>
              </div>
              <div className="flex justify-between">
                <span>Group Dorm:</span> <span>$8 per person</span>
              </div>
            </div>

            <h3 className="font-label-bold text-label-bold text-on-surface mb-2 border-b pb-1">
              Daily Dining
            </h3>
            <div className="text-sm text-on-surface-variant mb-6 space-y-1">
              <div className="flex justify-between">
                <span>Breakfast:</span> <span>$2.00</span>
              </div>
              <div className="flex justify-between">
                <span>Lunch:</span> <span>$3.50</span>
              </div>
              <div className="flex justify-between">
                <span>Dinner:</span> <span>$2.00</span>
              </div>
            </div>

            <Button variant="primary" className="w-full" asChild>
              <Link href="/get-involved#involvement-form">Send your volunteer interest</Link>
            </Button>
            <p className="text-xs text-on-surface-variant text-center mt-3">
              All proceeds go towards funding YAD and helping the youth of Cambodia.
            </p>
          </div>
        </div>
      </div>
      <PublicPhotoSection collection="volunteer" />
    </main>
  );
}
