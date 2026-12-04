import { PUBLIC_PAGE_HEROES } from "@/shared/constants/public-page-photography";
import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import { getDonors } from "@/server/public-data";
import { Button } from "@/shared/components/ui/Button";
import Link from "next/link";
import { SafeImage } from "@/shared/components/ui/SafeImage";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { Mark, PageHero, PaperCard, PaperChip, Statement } from "@/shared/components/editorial";

export const metadata = {
  title: "Our Donors - YAD Cambodia",
  description:
    "Recognizing the generous individuals and organizations that make our mission possible.",
};

export default async function DonorsShowcasePage() {
  // An unavailable database shows the empty state rather than an error page.
  const validDonors = await getDonors().catch(() => []);

  return (
    <main className="min-h-screen bg-background pb-24">
      <PageHero
        kicker="Our Supporters"
        title={
          <>
            Empowering change, <Mark>together.</Mark>
          </>
        }
        intro="We extend our deepest gratitude to the generous individuals, families, and organizations who believe in our mission and make our work in Cambodia possible."
        image={PUBLIC_PAGE_HEROES.donors}
      >
        <Button size="lg" asChild>
          <Link href="/donate">Become a Donor</Link>
        </Button>
      </PageHero>

      <section
        aria-label="Our Supporters"
        className="container relative mx-auto max-w-container-max px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        {validDonors.length > 0 ? (
          <StaggerGroup
            y={28}
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {validDonors.map((donor, index) => (
              <PaperCard
                href={`/donors/${donor.id}`}
                key={donor.id}
                tone={index % 3 === 1 ? "butter" : index % 3 === 2 ? "sky" : "paper"}
                className="min-w-0"
                tape
              >
                <div className="relative mb-6 flex aspect-[4/5] items-center justify-center overflow-hidden rounded-sm bg-surface-container">
                  {donor.avatar_url ? (
                    <SafeImage
                      alt={`Portrait of ${donor.name}`}
                      src={donor.avatar_url}
                      fill
                      // Older records may point to hosts outside the optimizer allowlist.
                      // Keep those direct; local assets and uploaded Supabase photos are resized.
                      unoptimized={
                        !donor.avatar_url.startsWith("/") &&
                        !/^https:\/\/[a-z0-9-]+\.supabase\.co\//i.test(donor.avatar_url)
                      }
                      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-6xl text-primary"
                    >
                      volunteer_activism
                    </span>
                  )}
                </div>
                <div className="mb-4">
                  <PaperChip>{donor.country || "Global"}</PaperChip>
                </div>
                <h2 className="break-words text-2xl font-semibold leading-snug tracking-tight">
                  {donor.name}
                </h2>
                {donor.description && (
                  <p className="mt-3 line-clamp-3 break-words text-base leading-relaxed">
                    {donor.description}
                  </p>
                )}
              </PaperCard>
            ))}
          </StaggerGroup>
        ) : (
          <PaperCard className="mx-auto max-w-2xl text-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined mx-auto mb-6 text-5xl text-primary"
            >
              volunteer_activism
            </span>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-primary">
              Be the First!
            </h2>
            <p className="mx-auto max-w-md text-base leading-relaxed text-on-surface-variant">
              Our public donor showcase is currently empty. Your generous contribution can help
              kickstart our mission and inspire others to give.
            </p>
          </PaperCard>
        )}
      </section>

      <RevealOnScroll className="container mx-auto max-w-container-max px-4 pb-8 text-center sm:px-6 lg:px-8">
        <Statement className="mb-14 text-primary">
          Transparency &amp; <Mark>Trust.</Mark>
        </Statement>
        <StaggerGroup y={28} className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <PaperCard>
            <span
              aria-hidden="true"
              className="material-symbols-outlined mb-6 text-4xl text-primary"
            >
              security
            </span>
            <h3 className="mb-4 text-xl font-bold">Secure Donations</h3>
            <p className="text-base leading-relaxed text-on-surface-variant">
              All transactions are fully encrypted and securely processed.
            </p>
          </PaperCard>
          <PaperCard tone="butter">
            <span aria-hidden="true" className="material-symbols-outlined mb-6 text-4xl">
              pie_chart
            </span>
            <h3 className="mb-4 text-xl font-bold">Direct Impact</h3>
            <p className="text-base leading-relaxed">
              Donations support our education, housing and community programs.
            </p>
          </PaperCard>
          <PaperCard tone="sky">
            <span aria-hidden="true" className="material-symbols-outlined mb-6 text-4xl">
              lock_person
            </span>
            <h3 className="mb-4 text-xl font-bold">Privacy Respected</h3>
            <p className="text-base leading-relaxed">
              You have full control over whether your donation is displayed publicly or kept
              anonymous.
            </p>
          </PaperCard>
        </StaggerGroup>
      </RevealOnScroll>
      <PublicPhotoSection collection="donors" />
    </main>
  );
}
