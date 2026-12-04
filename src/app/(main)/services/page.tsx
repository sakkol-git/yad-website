import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { Kicker, PaperCard, Statement } from "@/shared/components/editorial";
import { BookingSection } from "@/features/Entities/bookings/BookingSection";
import { ServicesHero } from "@/features/Static/service/ServicesHero";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore the YAD Homestay in Phnom Penh, compare room rates and request a stay.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const origin = getSiteUrl();
  return (
    <main className="pb-section-gap">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: origin },
          { name: "Our Services", url: origin + "/services" },
        ]}
      />
      <ServicesHero />
      <section
        id="homestay"
        aria-label="Homestay details"
        className="container mx-auto max-w-container-max px-4 pt-20 sm:px-6 lg:px-8 lg:pt-24"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <Kicker>YAD Homestay</Kicker>
            <Statement className="mb-6">Accommodation With Purpose</Statement>
            <p className="text-base md:text-lg text-on-surface-variant leading-relaxed mb-8">
              Whether you are a short-term visitor, a volunteer, or looking for a long-term stay in
              Phnom Penh, our central location offers comfortable living alongside our community. By
              staying with us, you directly fund our youth empowerment programs.
            </p>

            <h3 className="text-2xl text-on-surface tracking-tight mb-4">What&apos;s Included</h3>
            <ul className="list-disc pl-5 mb-10 space-y-2 text-on-surface-variant text-base md:text-lg leading-relaxed">
              <li>Free Wi-Fi access</li>
              <li>Clean drinking water</li>
              <li>Hot water</li>
              <li>Room cleaning once a week</li>
              <li>Access to Tuk-Tuk transportation networks</li>
            </ul>

            <h3 className="text-2xl text-on-surface tracking-tight mb-4">Authentic Khmer Dining</h3>
            <p className="text-base md:text-lg text-on-surface-variant leading-relaxed mb-6">
              Guests at the homestay have the chance to try authentic, home-style Khmer food cooked
              by our university residents from the DYTP program. Residents are also happy to teach
              guests Khmer cooking techniques!
            </p>
            <ul className="list-disc pl-5 mb-10 space-y-2 text-on-surface-variant text-base md:text-lg leading-relaxed">
              <li>
                <strong>Breakfast / Lunch / Dinner:</strong> $2.00 USD per meal
              </li>
            </ul>
          </div>

          <div className="grid h-fit grid-cols-1 gap-6 sm:grid-cols-2">
            <PaperCard tone="butter" tape>
              <span aria-hidden="true" className="material-symbols-outlined mb-6 text-4xl">
                bed
              </span>
              <h3 className="text-2xl font-semibold tracking-tight">Single Rooms</h3>
            </PaperCard>
            <PaperCard tone="sky">
              <span aria-hidden="true" className="material-symbols-outlined mb-6 text-4xl">
                king_bed
              </span>
              <h3 className="text-2xl font-semibold tracking-tight">Double Rooms</h3>
            </PaperCard>
            <PaperCard tone="forest" className="sm:col-span-2">
              <span aria-hidden="true" className="material-symbols-outlined mb-6 text-4xl">
                bed
              </span>
              <h3 className="text-2xl font-semibold tracking-tight">Group &amp; Dormitory</h3>
            </PaperCard>
          </div>
        </div>

        {/* Pricing Tables */}
        <PaperCard as="div" className="mb-12 [&>div]:p-4 sm:[&>div]:p-10">
          <Statement className="mb-12 text-primary">Current Rates</Statement>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Short Term */}
            <div>
              <h3 className="text-2xl text-on-surface tracking-tight mb-6 border-b border-outline-variant/30 pb-4">
                Short Term (Nightly)
              </h3>
              <table aria-label="Short term nightly room rates in USD" className="w-full text-left">
                <thead>
                  <tr className="text-on-surface-variant font-label-bold text-label-bold">
                    <th scope="col" className="py-2">
                      Room Type
                    </th>
                    <th scope="col" className="py-2 text-right">
                      Price (USD)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-highest text-on-surface">
                  <tr className="group hover:bg-surface-container-low transition-colors duration-300">
                    <td className="py-3 px-2">Single Room (Fan / Air-con)</td>
                    <td className="py-3 px-2 text-right font-medium">$7.00 / $9.00</td>
                  </tr>
                  <tr className="group hover:bg-surface-container-low transition-colors duration-300">
                    <td className="py-3 px-2">Double Room (Fan / Air-con)</td>
                    <td className="py-3 px-2 text-right font-medium">$10.00 / $12.00</td>
                  </tr>
                  <tr className="group hover:bg-surface-container-low transition-colors duration-300">
                    <td className="py-3 px-2">Group (Min 5 people)</td>
                    <td className="py-3 px-2 text-right font-medium">$6.00 per person</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Long Term */}
            <div>
              <h3 className="text-2xl text-on-surface tracking-tight mb-6 border-b border-outline-variant/30 pb-4">
                Long Term (Monthly)
              </h3>
              <table aria-label="Long term monthly room rates in USD" className="w-full text-left">
                <thead>
                  <tr className="text-on-surface-variant font-label-bold text-label-bold">
                    <th scope="col" className="py-2">
                      Room Type
                    </th>
                    <th scope="col" className="py-2 text-right">
                      Price (USD)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-highest text-on-surface">
                  <tr className="group hover:bg-surface-container-low transition-colors duration-300">
                    <td className="py-3 px-2">Single Room (Fan / Air-con)</td>
                    <td className="py-3 px-2 text-right font-medium">$120.00 / $180.00</td>
                  </tr>
                  <tr className="group hover:bg-surface-container-low transition-colors duration-300">
                    <td className="py-3 px-2">Double Room (Fan / Air-con)</td>
                    <td className="py-3 px-2 text-right font-medium">$150.00 / $210.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant mt-6">
            *Rates are subject to change. Please contact us to confirm current availability and
            pricing.
          </p>
        </PaperCard>
      </section>
      <BookingSection />
      <PublicPhotoSection collection="services" />
    </main>
  );
}
